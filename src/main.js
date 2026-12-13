// Punto de entrada: une la red, las reglas y las vistas

import QRCode from 'qrcode';

import { aplicar, crearPartida, vistaPublica, vistaJugador, ERRORES } from './partida/partida.js';
import { lados, hayQueElegir } from './tablero/tablero.js';
import { abrirSala, unirse, nuevoCodigo, codigoValido } from './red/red.js';
import { activarSonido, sonar } from './comun/sonido.js';
import { montarInicio } from './inicio/inicio.js';
import { montarMonitor } from './monitor/monitor.js';
import { montarProyector } from './proyector/proyector.js';
import { montarJugador } from './jugador/jugador.js';

const DOCE_HORAS = 12 * 3600 * 1000;

const ACCIONES_JUGADOR = ['jugar', 'pasar'];

// Textos que ve el usuario
const TEXTOS = {
  claveMala: 'Esa clave no es válida',
  sinSala: 'No encuentro esa sala. Revisa la clave',
  conectando: 'Conectando con la sala',
  salirMonitor: 'Si sales se cierra la sala para todos. ¿Salir?',
  terminar: 'Se pierde el marcador de esta partida. ¿Terminar?',
  velo: 'Toca para pantalla completa y sonido',
};

const raiz = document.getElementById('app');

const avisos = document.getElementById('avisos');

// Almacenamiento: si el navegador lo bloquea, el juego sigue sin guardar
function leer(clave, almacen = localStorage) {
  try {
    return JSON.parse(almacen.getItem(clave));
  } catch {
    return null;
  }
}

function guardar(clave, valor, almacen = localStorage) {
  try {
    almacen.setItem(clave, JSON.stringify(valor));
  } catch {
    // Sin almacenamiento disponible
  }
}

function borrar(clave, almacen = localStorage) {
  try {
    almacen.removeItem(clave);
  } catch {
    // Sin almacenamiento disponible
  }
}

const yo = leer('domino.yo') ?? {
  id: crypto.randomUUID(),
  nombre: '',
};

const app = {
  pantalla: 'portada',
  rol: 'jugador',
  codigo: '',
  estado: null,
  red: null,
  conexiones: new Map(),
  qr: '',
  desfase: 0,
  temporizador: null,
  elegir: null,
};

function ahora() {
  return Date.now() + app.desfase;
}

function avisar(texto) {
  avisos.textContent = texto;
  clearTimeout(avisar.espera);

  avisar.espera = setTimeout(() => {
    avisos.textContent = '';
  }, 3200);
}

function urlUnirse(codigo) {
  return `${location.origin}${location.pathname}?sala=${codigo}`;
}

function token(nombre) {
  return getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();
}

// Monitor: es el anfitrión y el único que aplica las reglas

function enviarEstados() {
  for (const [clave, conexion] of app.conexiones) {
    app.red?.enviar(clave, { t: 'estado', estado: vistaJugador(app.estado, conexion.id), ahora: Date.now() });
  }
}

function programarTiempo() {
  clearTimeout(app.temporizador);

  const { fase, config, turnoDesde } = app.estado;

  if (fase !== 'jugando' || !config.tiempo) {
    return;
  }

  const espera = Math.max(0, turnoDesde + config.tiempo * 1000 - Date.now());

  app.temporizador = setTimeout(() => despachar({ tipo: 'tiempo' }), espera);
}

function despachar(accion) {
  const { estado, error } = aplicar(app.estado, accion, Date.now());

  if (error) {
    return error;
  }

  app.estado = estado;

  guardar('domino.monitor', {
    codigo: app.codigo,
    estado,
    guardadoEn: Date.now(),
  });

  // El proyector solo lee esta copia sin manos
  guardar('domino.publico', vistaPublica(estado));

  enviarEstados();
  programarTiempo();
  pintarTodo();

  return null;
}

function alMensajeMonitor(clave, mensaje) {
  if (!mensaje || typeof mensaje !== 'object') {
    return;
  }

  if (mensaje.t === 'hola') {
    const id = String(mensaje.id ?? '').slice(0, 64);

    if (!id) {
      return;
    }

    const error = despachar({ tipo: 'unir', id, nombre: mensaje.nombre });

    if (error) {
      app.red.enviar(clave, { t: 'error', texto: error, fatal: true });
      return;
    }

    app.conexiones.set(clave, { id });
    enviarEstados();
    return;
  }

  const conexion = app.conexiones.get(clave);
  const accion = mensaje.accion;

  if (mensaje.t !== 'accion' || !conexion || !ACCIONES_JUGADOR.includes(accion?.tipo)) {
    return;
  }

  // El id siempre sale de la conexión, nunca del mensaje
  const error = despachar({
    tipo: accion.tipo,
    ficha: String(accion.ficha ?? ''),
    lado: accion.lado,
    id: conexion.id,
  });

  if (error) {
    app.red.enviar(clave, { t: 'error', texto: error });
  }
}

function alCerrarMonitor(clave) {
  const conexion = app.conexiones.get(clave);

  app.conexiones.delete(clave);

  const sigue = [...app.conexiones.values()].some((otra) => otra.id === conexion?.id);

  if (conexion && !sigue) {
    despachar({ tipo: 'salir', id: conexion.id });
  }
}

function generarQr(codigo) {
  const colores = {
    dark: token('--color-fondo'),
    light: token('--color-texto'),
  };

  QRCode.toString(urlUnirse(codigo), { type: 'svg', margin: 1, color: colores }).then((svg) => {
    app.qr = svg;
    pintarTodo();
  });
}

// Sonido según lo que cambió en la mesa
function sonidoDeCambio(antes, despues) {
  if (despues?.resultado && !antes?.resultado) {
    sonar(despues.resultado.tipo);
    return;
  }

  const ultima = despues?.historial?.at(-1);

  if (ultima && JSON.stringify(ultima) !== JSON.stringify(antes?.historial?.at(-1))) {
    sonar(ultima.tipo);
  }
}

// Proyector: otra ventana del mismo navegador que solo lee la copia pública
function abrirProyector(codigo) {
  app.rol = 'proyector';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.estado = leer('domino.publico');

  generarQr(codigo);

  window.addEventListener('storage', (evento) => {
    if (evento.key !== 'domino.publico') {
      return;
    }

    const anterior = app.estado;

    app.estado = leer('domino.publico');
    sonidoDeCambio(anterior, app.estado);
    pintarTodo();
  });

  const velo = document.createElement('button');

  velo.className = 'velo';
  velo.textContent = TEXTOS.velo;

  velo.addEventListener('click', () => {
    document.documentElement.requestFullscreen?.().catch(() => {});
    activarSonido();
    velo.remove();
  });

  document.body.append(velo);
  pintarTodo();
}

function crearSala(codigo, estadoGuardado) {
  app.rol = 'monitor';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.estado = estadoGuardado ?? crearPartida(codigo);

  // Tras recargar nadie está conectado hasta que vuelva a saludar
  for (const jugador of app.estado.jugadores) {
    jugador.conectado = false;
  }

  history.replaceState(null, '', `?monitor=${codigo}`);

  guardar('domino.monitor', {
    codigo,
    estado: app.estado,
    guardadoEn: Date.now(),
  });

  guardar('domino.publico', vistaPublica(app.estado));
  generarQr(codigo);

  app.red = abrirSala(codigo, {
    alAbrir: () => pintarTodo(),
    alError: avisar,
    alMensaje: alMensajeMonitor,
    alCerrar: alCerrarMonitor,
  });

  programarTiempo();
  pintarTodo();
}

// Jugador en su celular

function entrar(codigo) {
  app.rol = 'jugador';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.estado = null;

  guardar('domino.sala', { codigo }, sessionStorage);
  history.replaceState(null, '', `?sala=${codigo}`);

  app.red = unirse(codigo, {
    alAbrir: () => {
      app.red.enviar({ t: 'hola', ...yo });
    },

    alEstado: (estadoRed) => {
      if (estadoRed === 'sin-sala') {
        avisar(TEXTOS.sinSala);
      }
    },

    alMensaje: (mensaje) => {
      if (mensaje?.t === 'estado') {
        app.desfase = mensaje.ahora - Date.now();
        app.estado = mensaje.estado;

        // La ficha elegida se olvida si ya no está en la mano
        if (!app.estado.mano?.includes(app.elegir)) {
          app.elegir = null;
        }

        pintarTodo();
        return;
      }

      if (mensaje?.t === 'error' && mensaje.fatal) {
        salir();
        app.codigo = codigo;
        app.pantalla = 'perfil';
        pintarTodo();
        avisar(mensaje.texto);
        return;
      }

      if (mensaje?.t === 'error') {
        avisar(mensaje.texto);
      }
    },
  });

  pintarTodo();
}

// El monitor aplica la acción, el jugador la envía
function actuar(accion) {
  if (app.rol !== 'monitor') {
    app.red?.enviar({ t: 'accion', accion });
    return;
  }

  const error = despachar(accion);

  if (error) {
    avisar(error);
  }
}

function salir() {
  app.red?.cerrar();
  clearTimeout(app.temporizador);

  if (app.rol === 'monitor') {
    borrar('domino.monitor');
    borrar('domino.publico');
  }

  borrar('domino.sala', sessionStorage);
  history.replaceState(null, '', location.pathname);

  app.red = null;
  app.estado = null;
  app.conexiones.clear();
  app.qr = '';
  app.elegir = null;
  app.pantalla = 'portada';
  app.rol = 'jugador';
  pintarTodo();
}

function pintarTodo() {
  if (app.pantalla !== 'sala') {
    montarInicio(raiz, {
      pantalla: app.pantalla,
      codigo: app.codigo,
      yo,
    });
    return;
  }

  if (app.rol === 'proyector') {
    montarProyector(raiz, { estado: app.estado, qr: app.qr, urlUnirse: urlUnirse(app.codigo), ahora: Date.now() });
    return;
  }

  if (!app.estado) {
    raiz.dataset.vista = 'espera';
    raiz.innerHTML = `<main class="inicio"><p class="cuerpo">${TEXTOS.conectando}.</p></main>`;
    return;
  }

  if (app.rol === 'monitor') {
    montarMonitor(raiz, { estado: vistaPublica(app.estado), qr: app.qr, urlUnirse: urlUnirse(app.codigo), ahora: Date.now() });
    return;
  }

  montarJugador(raiz, { estado: app.estado, yo, elegir: app.elegir, ahora: ahora() });
}

// Eventos

// Revisa la ficha con lo que el jugador ya ve en su pantalla
function jugarFicha(ficha) {
  const { cadena, salidaObligada } = app.estado;

  if (cadena.length === 0 && salidaObligada && ficha !== salidaObligada) {
    avisar(ERRORES.salida);
    return;
  }

  const posibles = lados(cadena, ficha);

  if (posibles.length === 0) {
    app.elegir = null;
    avisar(ERRORES.noEntra);
    pintarTodo();
    return;
  }

  if (hayQueElegir(cadena, ficha)) {
    app.elegir = ficha;
    pintarTodo();
    return;
  }

  app.elegir = null;
  actuar({ tipo: 'jugar', ficha, lado: posibles[0] });
}

function alClic(evento) {
  const boton = evento.target.closest('[data-accion]');

  if (!boton || boton.disabled) {
    return;
  }

  const { accion, valor } = boton.dataset;

  if (accion === 'crear') {
    crearSala(nuevoCodigo());
  } else if (accion === 'volver') {
    app.pantalla = 'portada';
    history.replaceState(null, '', location.pathname);
    pintarTodo();
  } else if (accion === 'salir') {
    if (app.rol !== 'monitor' || confirm(TEXTOS.salirMonitor)) {
      salir();
    }
  } else if (accion === 'abrirProyector') {
    window.open(`?proyector=${app.codigo}`, 'proyector');
  } else if (accion === 'modo' || accion === 'salida') {
    actuar({ tipo: 'configurar', [accion]: valor });
  } else if (accion === 'meta' || accion === 'tiempo') {
    actuar({ tipo: 'configurar', [accion]: Number(valor) });
  } else if (accion === 'asiento') {
    actuar({ tipo: 'asiento', id: valor });
  } else if (accion === 'nuevaPartida') {
    if (app.estado.fase === 'fin-partida' || confirm(TEXTOS.terminar)) {
      actuar({ tipo: 'nuevaPartida' });
    }
  } else if (accion === 'jugar') {
    jugarFicha(valor);
  } else if (accion === 'lado') {
    actuar({ tipo: 'jugar', ficha: app.elegir, lado: valor });
    app.elegir = null;
    pintarTodo();
  } else if (accion === 'cancelar') {
    app.elegir = null;
    pintarTodo();
  } else {
    actuar({ tipo: accion });
  }
}

function alEnviar(evento) {
  const formulario = evento.target.closest('[data-formulario]');

  if (!formulario) {
    return;
  }

  evento.preventDefault();

  if (formulario.dataset.formulario === 'unirse') {
    const codigo = formulario.codigo.value.trim().toUpperCase();

    if (!codigoValido(codigo)) {
      avisar(TEXTOS.claveMala);
      return;
    }

    app.codigo = codigo;
    app.pantalla = 'perfil';
    history.replaceState(null, '', `?sala=${codigo}`);
    pintarTodo();
    return;
  }

  yo.nombre = formulario.nombre.value.trim();
  guardar('domino.yo', yo);
  entrar(app.codigo);
}

// Arranque: reanuda el monitor o la sala si se recargó la página

function arrancar() {
  const parametros = new URLSearchParams(location.search);
  const monitor = parametros.get('monitor');
  const proyector = parametros.get('proyector');
  const sala = (parametros.get('sala') ?? '').toUpperCase();
  const guardado = leer('domino.monitor');
  const sesion = leer('domino.sala', sessionStorage);

  if (codigoValido(proyector ?? '')) {
    abrirProyector(proyector);
    return;
  }

  if (monitor && guardado?.codigo === monitor && Date.now() - guardado.guardadoEn < DOCE_HORAS) {
    crearSala(monitor, guardado.estado);
    return;
  }

  if (codigoValido(sala) && sesion?.codigo === sala) {
    entrar(sala);
    return;
  }

  if (codigoValido(sala)) {
    app.codigo = sala;
    app.pantalla = 'perfil';
  }

  pintarTodo();
}

raiz.addEventListener('click', alClic);
raiz.addEventListener('submit', alEnviar);

arrancar();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
