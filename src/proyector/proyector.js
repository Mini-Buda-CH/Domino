// Pantalla para el público: sala de espera y luego la mesa en grande, sin botones

import { MAX_JUGADORES } from '../partida/partida.js';
import { esc, logo, pintar, esqueleto, region, barraTiempo } from '../comun/html.js';
import { tablero, marcador, asientos, resultado, colorDe, textoJuego } from '../comun/mesa.js';
import { listaLobby } from '../monitor/monitor.js';

// Textos que ve el usuario
const TEXTOS = {
  titulo: 'Dominó',
  entrar: 'Escanea el código o entra con la clave.',
  jugadores: 'Jugadores',
  equipos: 'Por equipos',
  individual: 'Individual',
  meta: 'a',
  puntos: 'puntos',
  turno: 'Turno de',
  sinMonitor: 'Abre el proyector desde el monitor de la sala.',
};

function lobby(raiz, ctx) {
  const { estado } = ctx;
  const modo = estado.config.modo === 'equipos' ? TEXTOS.equipos : TEXTOS.individual;

  esqueleto(raiz, 'proyector-lobby', `
    <main class="proyector lobby-proyector">
      <section class="lobby-sala">
        ${logo('logo-grande')}
        <h1 class="titulo">${TEXTOS.titulo}</h1>
        <p class="cuerpo">${TEXTOS.entrar}</p>
        <div class="lobby-codigo">
          <div class="qr" data-region="qr"></div>
          <p class="clave" data-region="clave"></p>
        </div>
      </section>
      <section class="lobby-panel">
        <h2 class="subtitulo" data-region="titulo-jugadores"></h2>
        <p class="cuerpo" data-region="modo"></p>
        <div data-region="jugadores"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'qr'), ctx.qr);
  pintar(region(raiz, 'clave'), `<span>${esc(estado.codigo)}</span><small>${esc(ctx.urlUnirse)}</small>`);
  pintar(region(raiz, 'titulo-jugadores'), `${TEXTOS.jugadores} (${estado.jugadores.length}/${MAX_JUGADORES})`);
  pintar(region(raiz, 'modo'), `${modo}, ${TEXTOS.meta} ${estado.config.meta} ${TEXTOS.puntos}. ${textoJuego(estado)}.`);
  pintar(region(raiz, 'jugadores'), listaLobby(estado, false));
}

function juego(raiz, ctx) {
  const { estado } = ctx;
  const jugador = estado.jugadores[estado.turno];
  const turno = estado.fase === 'jugando' ? `<p class="turno grande-turno" ${colorDe(estado, estado.turno)}><span class="asiento-color"></span>${TEXTOS.turno} <strong>${esc(jugador?.nombre)}</strong></p>${barraTiempo(estado, ctx.ahora)}` : '';

  esqueleto(raiz, 'proyector-juego', `
    <main class="proyector juego-proyector">
      <section class="mesa">
        <div data-region="turno"></div>
        <div data-region="tablero"></div>
      </section>
      <aside class="lateral">
        ${logo()}
        <div data-region="marcador"></div>
        <div data-region="asientos"></div>
      </aside>
      <div class="capa-resultado" data-region="resultado"></div>
    </main>
  `);

  pintar(region(raiz, 'turno'), turno);
  pintar(region(raiz, 'tablero'), tablero(estado, 10));
  pintar(region(raiz, 'marcador'), marcador(estado));
  pintar(region(raiz, 'asientos'), asientos(estado));
  pintar(region(raiz, 'resultado'), resultado(estado));
}

export function montarProyector(raiz, ctx) {
  if (!ctx.estado) {
    esqueleto(raiz, 'proyector-vacio', `<main class="inicio"><p class="cuerpo">${TEXTOS.sinMonitor}</p></main>`);
    return;
  }

  if (ctx.estado.fase === 'lobby') {
    lobby(raiz, ctx);
  } else {
    juego(raiz, ctx);
  }
}
