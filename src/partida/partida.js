// Reglas del dominó clásico. Funciones puras: el monitor es el único que las aplica

import { reparto, crearJuego, barajar, dobleMayor, sumarMano } from '../fichas/fichas.js';
import { lados, colocar, tieneJugada } from '../tablero/tablero.js';

export const MAX_JUGADORES = 12;

export const METAS = [50, 100, 150, 200];

export const TIEMPOS = [0, 30, 60];

export const SALIDAS = ['rota', 'ganador'];

export const MODOS = ['equipos', 'individual'];

const LARGO_HISTORIAL = 12;

// Errores que ve el usuario
export const ERRORES = {
  fase: 'Ahora no se puede hacer eso',
  llena: 'La mesa ya tiene 12 jugadores',
  yaEmpezo: 'La partida ya empezó',
  equipos: 'Por equipos se necesita un número par, de 4 a 12',
  individual: 'Se necesitan de 2 a 12 jugadores',
  noTurno: 'No es tu turno',
  noFicha: 'No tienes esa ficha',
  noEntra: 'Esa ficha no entra',
  salida: 'Debes salir con la mula indicada',
  tienesJugada: 'Tienes jugada, no puedes pasar',
};

export function crearPartida(codigo) {
  return {
    codigo,
    fase: 'lobby',
    config: {
      modo: 'equipos',
      meta: 100,
      salida: 'rota',
      tiempo: 0,
    },
    jugadores: [],
    manos: {},
    fuera: [],
    cadena: [],
    turno: 0,
    turnoDesde: 0,
    salidor: 0,
    salidaObligada: null,
    numeroMano: 0,
    marcador: {},
    historial: [],
    resultado: null,
    campeon: null,
  };
}

export function buscarJugador(estado, id) {
  return estado.jugadores.find((jugador) => jugador.id === id) ?? null;
}

// Bando: equipo A (asientos pares), equipo B (nones) o el propio jugador
export function bando(estado, indice) {
  if (estado.config.modo === 'equipos') {
    return indice % 2 === 0 ? 'A' : 'B';
  }

  return estado.jugadores[indice].id;
}

export function bandos(estado) {
  if (estado.config.modo === 'equipos') {
    return ['A', 'B'];
  }

  return estado.jugadores.map((jugador) => jugador.id);
}

export function faltaParaIniciar(estado) {
  const cuantos = estado.jugadores.length;

  if (estado.config.modo === 'equipos' && (cuantos < 4 || cuantos % 2 !== 0)) {
    return ERRORES.equipos;
  }

  if (cuantos < 2 || cuantos > MAX_JUGADORES) {
    return ERRORES.individual;
  }

  return null;
}

function anotar(estado, entrada) {
  estado.historial = [...estado.historial, entrada].slice(-LARGO_HISTORIAL);
}

function siguienteSalidor(estado) {
  const total = estado.jugadores.length;
  const ganador = estado.resultado?.jugadorGanador;

  if (estado.config.salida === 'ganador' && Number.isInteger(ganador)) {
    return ganador;
  }

  return (estado.salidor + 1) % total;
}

function repartir(estado, ahora, azar) {
  const total = estado.jugadores.length;
  const primera = estado.numeroMano === 1;
  const salidor = primera ? 0 : siguienteSalidor(estado);

  // Sin dobles repartidos en la primera mano se vuelve a repartir
  for (;;) {
    const { maximo, fichas } = reparto(total);
    const juego = barajar(crearJuego(maximo), azar);

    estado.manos = {};

    estado.jugadores.forEach((jugador, i) => {
      estado.manos[jugador.id] = juego.slice(i * fichas, (i + 1) * fichas);
    });

    estado.fuera = juego.slice(total * fichas);

    if (!primera) {
      estado.salidor = salidor;
      estado.salidaObligada = null;
      break;
    }

    const doble = dobleMayor(Object.values(estado.manos).flat());

    if (doble) {
      estado.salidor = estado.jugadores.findIndex((jugador) => estado.manos[jugador.id].includes(doble));
      estado.salidaObligada = doble;
      break;
    }
  }

  estado.fase = 'jugando';
  estado.cadena = [];
  estado.turno = estado.salidor;
  estado.turnoDesde = ahora;
  estado.historial = [];
  estado.resultado = null;
}

function restos(estado) {
  const suma = {};

  for (const jugador of estado.jugadores) {
    suma[jugador.id] = sumarMano(estado.manos[jugador.id]);
  }

  return suma;
}

function ganadorDelCierre(estado, suma) {
  const porBando = {};

  estado.jugadores.forEach((jugador, i) => {
    const clave = bando(estado, i);

    porBando[clave] = (porBando[clave] ?? 0) + suma[jugador.id];
  });

  const minimo = Math.min(...Object.values(porBando));
  const empatados = Object.keys(porBando).filter((clave) => porBando[clave] === minimo);

  return empatados.length === 1 ? empatados[0] : null;
}

// Liquida la mano una sola vez y revisa la meta
function liquidar(estado, tipo, indiceGanador) {
  if (estado.resultado?.numero === estado.numeroMano) {
    return;
  }

  const suma = restos(estado);
  const ganador = tipo === 'dominada' ? bando(estado, indiceGanador) : ganadorDelCierre(estado, suma);
  const indices = estado.jugadores.map((_, i) => i);
  let puntos = 0;
  let jugadorGanador = null;

  if (ganador !== null) {
    const propios = indices.filter((i) => bando(estado, i) === ganador);
    const rivales = indices.filter((i) => bando(estado, i) !== ganador);

    puntos = rivales.reduce((total, i) => total + suma[estado.jugadores[i].id], 0);

    // En cierre sale después el de menos puntos del bando ganador
    propios.sort((x, y) => suma[estado.jugadores[x].id] - suma[estado.jugadores[y].id]);

    jugadorGanador = tipo === 'dominada' ? indiceGanador : propios[0];

    estado.marcador[ganador] = (estado.marcador[ganador] ?? 0) + puntos;
  }

  estado.resultado = {
    numero: estado.numeroMano,
    tipo,
    ganador,
    jugadorGanador,
    puntos,
    restos: suma,
    manos: structuredClone(estado.manos),
  };

  const alcanzo = ganador !== null && estado.marcador[ganador] >= estado.config.meta;

  estado.campeon = alcanzo ? ganador : null;
  estado.fase = alcanzo ? 'fin-partida' : 'fin-mano';
}

function nadiePuede(estado) {
  return estado.jugadores.every((jugador) => !tieneJugada(estado.cadena, estado.manos[jugador.id]));
}

function avanzarTurno(estado, ahora) {
  estado.turno = (estado.turno + 1) % estado.jugadores.length;
  estado.turnoDesde = ahora;
}

function jugar(estado, indice, ficha, lado, ahora) {
  const jugador = estado.jugadores[indice];
  const mano = estado.manos[jugador.id];

  if (!mano.includes(ficha)) {
    return ERRORES.noFicha;
  }

  if (estado.cadena.length === 0 && estado.salidaObligada && ficha !== estado.salidaObligada) {
    return ERRORES.salida;
  }

  const posibles = lados(estado.cadena, ficha);

  if (posibles.length === 0) {
    return ERRORES.noEntra;
  }

  const ladoFinal = posibles.includes(lado) ? lado : posibles[0];

  estado.cadena = colocar(estado.cadena, ficha, ladoFinal);
  estado.manos[jugador.id] = mano.filter((id) => id !== ficha);
  estado.salidaObligada = null;

  anotar(estado, { tipo: 'ficha', jugador: jugador.id, ficha, lado: ladoFinal });

  if (estado.manos[jugador.id].length === 0) {
    liquidar(estado, 'dominada', indice);
  } else if (nadiePuede(estado)) {
    liquidar(estado, 'cierre', null);
  } else {
    avanzarTurno(estado, ahora);
  }

  return null;
}

function pasar(estado, indice, ahora) {
  const jugador = estado.jugadores[indice];

  if (tieneJugada(estado.cadena, estado.manos[jugador.id])) {
    return ERRORES.tienesJugada;
  }

  anotar(estado, { tipo: 'paso', jugador: jugador.id });
  avanzarTurno(estado, ahora);

  return null;
}

// Tiempo agotado: juega la primera ficha que entre o pasa
function jugadaAutomatica(estado, ahora) {
  const indice = estado.turno;
  const mano = estado.manos[estado.jugadores[indice].id];
  const obligada = estado.cadena.length === 0 ? estado.salidaObligada : null;
  const ficha = obligada ?? mano.find((id) => lados(estado.cadena, id).length > 0);

  if (!ficha) {
    return pasar(estado, indice, ahora);
  }

  return jugar(estado, indice, ficha, 'izquierda', ahora);
}

function configurar(estado, accion) {
  const cambios = {
    modo: MODOS.includes(accion.modo) ? accion.modo : undefined,
    meta: METAS.includes(accion.meta) ? accion.meta : undefined,
    salida: SALIDAS.includes(accion.salida) ? accion.salida : undefined,
    tiempo: TIEMPOS.includes(accion.tiempo) ? accion.tiempo : undefined,
  };

  for (const [clave, valor] of Object.entries(cambios)) {
    if (valor !== undefined) {
      estado.config[clave] = valor;
    }
  }
}

function unir(estado, accion) {
  const existente = buscarJugador(estado, accion.id);
  const nombre = String(accion.nombre ?? '').trim().slice(0, 20) || 'Jugador';

  if (existente) {
    existente.conectado = true;
    existente.nombre = nombre;
    return null;
  }

  if (estado.fase !== 'lobby') {
    return ERRORES.yaEmpezo;
  }

  if (estado.jugadores.length >= MAX_JUGADORES) {
    return ERRORES.llena;
  }

  estado.jugadores.push({ id: accion.id, nombre, conectado: true });

  return null;
}

function salir(estado, accion) {
  const jugador = buscarJugador(estado, accion.id);

  if (!jugador) {
    return;
  }

  if (estado.fase === 'lobby') {
    estado.jugadores = estado.jugadores.filter((otro) => otro.id !== accion.id);
  } else {
    jugador.conectado = false;
  }
}

// Cambia de asiento al jugador con el siguiente
function cambiarAsiento(estado, accion) {
  const i = estado.jugadores.findIndex((jugador) => jugador.id === accion.id);
  const total = estado.jugadores.length;

  if (i < 0 || total < 2) {
    return;
  }

  const j = (i + 1) % total;

  [estado.jugadores[i], estado.jugadores[j]] = [estado.jugadores[j], estado.jugadores[i]];
}

function iniciar(estado, ahora, azar) {
  const falta = faltaParaIniciar(estado);

  if (falta) {
    return falta;
  }

  estado.marcador = {};

  for (const clave of bandos(estado)) {
    estado.marcador[clave] = 0;
  }

  estado.numeroMano = 1;
  estado.salidor = 0;
  estado.campeon = null;
  estado.resultado = null;

  repartir(estado, ahora, azar);

  return null;
}

function nuevaPartida(estado) {
  estado.fase = 'lobby';
  estado.manos = {};
  estado.fuera = [];
  estado.cadena = [];
  estado.historial = [];
  estado.resultado = null;
  estado.campeon = null;
  estado.marcador = {};
  estado.numeroMano = 0;
}

// Fases en las que vale cada acción. null es en cualquiera
const FASES = {
  unir: null,
  salir: null,
  configurar: ['lobby'],
  asiento: ['lobby'],
  iniciar: ['lobby'],
  jugar: ['jugando'],
  pasar: ['jugando'],
  tiempo: ['jugando'],
  siguienteMano: ['fin-mano'],
  nuevaPartida: ['jugando', 'fin-mano', 'fin-partida'],
};

export function aplicar(estadoActual, accion, ahora = Date.now(), azar = Math.random) {
  const fases = FASES[accion?.tipo];

  if (fases === undefined) {
    return { estado: estadoActual, error: ERRORES.fase };
  }

  if (fases && !fases.includes(estadoActual.fase)) {
    return { estado: estadoActual, error: ERRORES.fase };
  }

  const estado = structuredClone(estadoActual);
  const indice = estado.jugadores.findIndex((jugador) => jugador.id === accion.id);
  const esTurno = indice >= 0 && indice === estado.turno;
  let error = null;

  if (accion.tipo === 'unir') {
    error = unir(estado, accion);
  } else if (accion.tipo === 'salir') {
    salir(estado, accion);
  } else if (accion.tipo === 'configurar') {
    configurar(estado, accion);
  } else if (accion.tipo === 'asiento') {
    cambiarAsiento(estado, accion);
  } else if (accion.tipo === 'iniciar') {
    error = iniciar(estado, ahora, azar);
  } else if (accion.tipo === 'jugar') {
    error = esTurno ? jugar(estado, indice, accion.ficha, accion.lado, ahora) : ERRORES.noTurno;
  } else if (accion.tipo === 'pasar') {
    error = esTurno ? pasar(estado, indice, ahora) : ERRORES.noTurno;
  } else if (accion.tipo === 'tiempo') {
    error = jugadaAutomatica(estado, ahora);
  } else if (accion.tipo === 'siguienteMano') {
    estado.numeroMano++;
    repartir(estado, ahora, azar);
  } else if (accion.tipo === 'nuevaPartida') {
    nuevaPartida(estado);
  }

  if (error) {
    return { estado: estadoActual, error };
  }

  return { estado, error: null };
}

// Lo que pueden ver todos: sin caras de fichas en mano ni fuera de juego
export function vistaPublica(estado) {
  const { manos, fuera, ...resto } = estado;
  const cuentas = {};

  for (const jugador of estado.jugadores) {
    cuentas[jugador.id] = manos[jugador.id]?.length ?? 0;
  }

  return { ...resto, cuentas };
}

export function vistaJugador(estado, id) {
  return {
    ...vistaPublica(estado),
    mano: estado.manos[id] ?? [],
  };
}
