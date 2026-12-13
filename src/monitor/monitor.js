// Panel del anfitrión: crea la sala, configura y lleva la partida sin ver las caras de las fichas

import { METAS, TIEMPOS, MAX_JUGADORES, bando, faltaParaIniciar } from '../partida/partida.js';
import { esc, logo, icono, pintar, esqueleto, region, barraTiempo } from '../comun/html.js';
import { tablero, marcador, asientos, historial, resultado, colorDe, textoJuego, TEXTOS as MESA } from '../comun/mesa.js';

// Textos que ve el usuario
const TEXTOS = {
  titulo: 'Dominó',
  entrar: 'Escanea el código o entra con la clave de sala.',
  jugadores: 'Jugadores',
  esperando: 'Esperando jugadores.',
  cambiar: 'Cambiar de lugar',
  modo: 'Modo',
  equipos: 'Por equipos',
  individual: 'Individual',
  meta: 'Meta de puntos',
  salida: 'Quién sale después',
  rota: 'Rota a la derecha',
  ganador: 'El ganador',
  tiempo: 'Tiempo por turno',
  sinLimite: 'Sin límite',
  proyector: 'Abrir proyector',
  iniciar: 'Iniciar partida',
  salir: 'Salir',
  sala: 'Sala',
  turno: 'Turno de',
  siguiente: 'Siguiente mano',
  nueva: 'Nueva partida',
  terminar: 'Terminar y volver a la sala',
  privado: 'Este panel nunca muestra las fichas de nadie.',
  historial: 'Jugadas',
};

function grupo(etiqueta, accion, opciones, actual) {
  const botones = opciones.map(([valor, texto]) => {
    const activo = actual === valor;

    return `<button class="opcion" data-accion="${accion}" data-valor="${valor}" aria-pressed="${activo}">${texto}</button>`;
  });

  return `
    <div class="ajuste">
      <p class="etiqueta">${etiqueta}</p>
      <div class="grupo" role="group" aria-label="${etiqueta}">${botones.join('')}</div>
    </div>
  `;
}

function ajustes(estado) {
  const { config } = estado;
  const metas = METAS.map((meta) => [meta, String(meta)]);
  const tiempos = TIEMPOS.map((segundos) => [segundos, segundos ? `${segundos} s` : TEXTOS.sinLimite]);

  return `
    <div class="ajustes">
      ${grupo(TEXTOS.modo, 'modo', [['equipos', TEXTOS.equipos], ['individual', TEXTOS.individual]], config.modo)}
      ${grupo(TEXTOS.meta, 'meta', metas, config.meta)}
      ${grupo(TEXTOS.salida, 'salida', [['rota', TEXTOS.rota], ['ganador', TEXTOS.ganador]], config.salida)}
      ${grupo(TEXTOS.tiempo, 'tiempo', tiempos, config.tiempo)}
    </div>
  `;
}

export function listaLobby(estado, conBotones) {
  if (estado.jugadores.length === 0) {
    return `<p class="tenue">${TEXTOS.esperando}</p>`;
  }

  const filas = estado.jugadores.map((jugador, i) => {
    const pareja = estado.config.modo === 'equipos' ? `<small>${MESA.equipo} ${bando(estado, i)}</small>` : '';
    const boton = conBotones && estado.jugadores.length > 1 ? `<button class="fantasma chico" data-accion="asiento" data-valor="${esc(jugador.id)}" aria-label="${TEXTOS.cambiar}: ${esc(jugador.nombre)}">${icono('cambiar')}</button>` : '';

    return `
      <li class="asiento ${jugador.conectado ? '' : 'desconectado'}" ${colorDe(estado, i)}>
        <span class="asiento-color"></span>
        <span class="asiento-nombre"><strong>${esc(jugador.nombre)}</strong>${pareja}</span>
        ${boton}
      </li>
    `;
  });

  return `<ul class="asientos ${filas.length > 6 ? 'muchos' : ''}">${filas.join('')}</ul>`;
}

function lobby(raiz, ctx) {
  const { estado } = ctx;
  const falta = faltaParaIniciar(estado);

  esqueleto(raiz, 'monitor-lobby', `
    <main class="monitor lobby">
      <header class="barra">
        ${logo()}
        <button class="fantasma" data-accion="salir">${icono('salir')}${TEXTOS.salir}</button>
      </header>
      <section class="lobby-sala">
        <h1 class="titulo">${TEXTOS.titulo}</h1>
        <p class="cuerpo">${TEXTOS.entrar}</p>
        <div class="lobby-codigo">
          <div class="qr" data-region="qr"></div>
          <p class="clave" data-region="clave"></p>
        </div>
      </section>
      <section class="lobby-panel">
        <h2 class="subtitulo" data-region="titulo-jugadores"></h2>
        <div data-region="jugadores"></div>
        <div data-region="ajustes"></div>
        <div class="acciones" data-region="iniciar"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'qr'), ctx.qr);
  pintar(region(raiz, 'clave'), `<span>${esc(estado.codigo)}</span><small>${esc(ctx.urlUnirse)}</small>`);
  pintar(region(raiz, 'titulo-jugadores'), `${TEXTOS.jugadores} (${estado.jugadores.length}/${MAX_JUGADORES})`);
  pintar(region(raiz, 'jugadores'), listaLobby(estado, true));
  pintar(region(raiz, 'ajustes'), `<p class="etiqueta">${textoJuego(estado)}.</p>${ajustes(estado)}`);

  pintar(region(raiz, 'iniciar'), `
    <button class="secundario" data-accion="abrirProyector">${icono('proyector')}${TEXTOS.proyector}</button>
    <button class="primario grande" data-accion="iniciar" ${falta ? 'disabled' : ''}>${TEXTOS.iniciar}</button>
    ${falta ? `<p class="tenue">${falta}.</p>` : ''}
  `);
}

function turno(estado, ahora) {
  if (estado.fase !== 'jugando') {
    return '';
  }

  const jugador = estado.jugadores[estado.turno];

  return `
    <p class="turno" ${colorDe(estado, estado.turno)}><span class="asiento-color"></span>${TEXTOS.turno} <strong>${esc(jugador?.nombre)}</strong></p>
    ${barraTiempo(estado, ahora)}
  `;
}

function mandos(estado) {
  if (estado.fase === 'fin-mano') {
    return `<button class="primario grande" data-accion="siguienteMano">${TEXTOS.siguiente}</button>`;
  }

  if (estado.fase === 'fin-partida') {
    return `<button class="primario grande" data-accion="nuevaPartida">${TEXTOS.nueva}</button>`;
  }

  return `<button class="fantasma" data-accion="nuevaPartida">${TEXTOS.terminar}</button>`;
}

function juego(raiz, ctx) {
  const { estado } = ctx;

  esqueleto(raiz, 'monitor-juego', `
    <main class="monitor juego">
      <header class="barra">
        ${logo()}
        <p class="clave-mini">${TEXTOS.sala} ${esc(estado.codigo)}. ${TEXTOS.privado}</p>
        <button class="fantasma" data-accion="abrirProyector" aria-label="${TEXTOS.proyector}">${icono('proyector')}</button>
        <button class="fantasma" data-accion="salir" aria-label="${TEXTOS.salir}">${icono('salir')}</button>
      </header>
      <section class="mesa">
        <div data-region="turno"></div>
        <div data-region="tablero"></div>
        <div data-region="resultado"></div>
        <div class="acciones" data-region="mandos"></div>
      </section>
      <aside class="lateral">
        <div data-region="marcador"></div>
        <div data-region="asientos"></div>
        <h2 class="subtitulo">${TEXTOS.historial}</h2>
        <div data-region="historial"></div>
      </aside>
    </main>
  `);

  pintar(region(raiz, 'turno'), turno(estado, ctx.ahora));
  pintar(region(raiz, 'tablero'), tablero(estado, 7));
  pintar(region(raiz, 'resultado'), resultado(estado));
  pintar(region(raiz, 'mandos'), mandos(estado));
  pintar(region(raiz, 'marcador'), marcador(estado));
  pintar(region(raiz, 'asientos'), asientos(estado));
  pintar(region(raiz, 'historial'), historial(estado));
}

export function montarMonitor(raiz, ctx) {
  if (ctx.estado.fase === 'lobby') {
    lobby(raiz, ctx);
  } else {
    juego(raiz, ctx);
  }
}
