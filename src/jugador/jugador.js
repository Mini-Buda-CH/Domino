// Vista del jugador en su celular: su mano, las puntas y el botón de pasar

import { buscarJugador, bando } from '../partida/partida.js';
import { valores } from '../fichas/fichas.js';
import { extremos } from '../tablero/tablero.js';
import { esc, logo, icono, pintar, esqueleto, region, fichaPorId, barraTiempo } from '../comun/html.js';
import { marcador, asientos, resultado, colorDe, LISTA, TEXTOS as MESA } from '../comun/mesa.js';

// Textos que ve el usuario
const TEXTOS = {
  sala: 'en sala',
  salir: 'Salir',
  esperando: 'Esperando a que el anfitrión inicie la partida.',
  conEquipo: 'Juegas con',
  individual: 'Juegas individual.',
  teToca: 'Te toca',
  turnoDe: 'Turno de',
  sales: 'Sales con la mula',
  puntas: 'Puntas',
  mesaVacia: 'Mesa vacía',
  donde: '¿Dónde la pones?',
  sobre: 'Sobre el',
  cancelar: 'Cancelar',
  pasar: 'Pasar',
  tuMano: 'Tu mano',
  esperaMano: 'El anfitrión dará la siguiente mano.',
  conectando: 'Conectando con la sala.',
};

function estado(ctx, indice) {
  const { estado: partida } = ctx;

  if (partida.fase === 'lobby') {
    const mio = bando(partida, indice);
    const companeros = partida.jugadores.filter((jugador, i) => i !== indice && bando(partida, i) === mio).map((jugador) => esc(jugador.nombre));
    const equipo = companeros.length ? `${TEXTOS.conEquipo} ${LISTA.format(companeros)}. ${MESA.equipo} ${mio}.` : '';
    const detalle = partida.config.modo === 'equipos' ? equipo : TEXTOS.individual;

    return `<p class="cuerpo">${TEXTOS.esperando} ${detalle}</p>`;
  }

  if (partida.fase !== 'jugando') {
    return '';
  }

  const miTurno = partida.turno === indice;
  const quien = partida.jugadores[partida.turno];
  const texto = miTurno ? `<strong>${TEXTOS.teToca}</strong>` : `${TEXTOS.turnoDe} <strong>${esc(quien?.nombre)}</strong>`;
  const mula = miTurno && partida.salidaObligada && partida.cadena.length === 0 ? `. ${TEXTOS.sales} ${valores(partida.salidaObligada).join(' y ')}` : '';

  return `
    <p class="turno ${miTurno ? 'mi-turno' : ''}" ${colorDe(partida, partida.turno)}><span class="asiento-color"></span>${texto}${mula}</p>
    ${barraTiempo(partida, ctx.ahora)}
  `;
}

function puntas(partida) {
  if (partida.fase !== 'jugando') {
    return '';
  }

  const extremo = extremos(partida.cadena);

  if (!extremo) {
    return `<p class="puntas"><span class="etiqueta">${TEXTOS.puntas}</span><span class="tenue">${TEXTOS.mesaVacia}</span></p>`;
  }

  return `
    <p class="puntas" aria-label="${TEXTOS.puntas} ${extremo.izquierda} y ${extremo.derecha}">
      <span class="etiqueta">${TEXTOS.puntas}</span>
      <span class="punta">${extremo.izquierda}</span>
      <span class="punta">${extremo.derecha}</span>
    </p>
  `;
}

function eleccion(ctx) {
  if (!ctx.elegir) {
    return '';
  }

  const extremo = extremos(ctx.estado.cadena);

  return `
    <div class="eleccion" role="group" aria-label="${TEXTOS.donde}">
      <p class="etiqueta">${TEXTOS.donde}</p>
      <div class="fila">
        <button class="primario" data-accion="lado" data-valor="izquierda">${TEXTOS.sobre} ${extremo.izquierda}</button>
        <button class="primario" data-accion="lado" data-valor="derecha">${TEXTOS.sobre} ${extremo.derecha}</button>
      </div>
      <button class="fantasma" data-accion="cancelar">${TEXTOS.cancelar}</button>
    </div>
  `;
}

// Sin resaltar fichas válidas: cada quien piensa su jugada
function mano(ctx, indice) {
  const { estado: partida } = ctx;
  const miTurno = partida.fase === 'jugando' && partida.turno === indice;

  const fichas = (partida.mano ?? []).map((id) => {
    const elegida = ctx.elegir === id;

    return `<button class="ficha-mano ${elegida ? 'elegida' : ''}" data-accion="jugar" data-valor="${id}" ${miTurno ? '' : 'disabled'}>${fichaPorId(id, { vertical: true })}</button>`;
  });

  return `
    <p class="etiqueta">${TEXTOS.tuMano}</p>
    <div class="mano">${fichas.join('')}</div>
  `;
}

function pie(ctx, indice) {
  const { estado: partida } = ctx;

  if (partida.fase === 'fin-mano') {
    return `<p class="tenue">${TEXTOS.esperaMano}</p>`;
  }

  if (partida.fase !== 'jugando') {
    return '';
  }

  const miTurno = partida.turno === indice;

  return `<button class="secundario grande" data-accion="pasar" ${miTurno && !ctx.elegir ? '' : 'disabled'}>${icono('pasar')}${TEXTOS.pasar}</button>`;
}

export function montarJugador(raiz, ctx) {
  const partida = ctx.estado;
  const indice = partida.jugadores.findIndex((jugador) => jugador.id === ctx.yo.id);
  const yo = buscarJugador(partida, ctx.yo.id);

  esqueleto(raiz, 'jugador', `
    <main class="jugador">
      <header class="barra">
        ${logo()}
        <p class="clave-mini" data-region="nombre"></p>
        <button class="fantasma" data-accion="salir" aria-label="${TEXTOS.salir}">${icono('salir')}</button>
      </header>
      <section data-region="estado"></section>
      <section data-region="puntas"></section>
      <section data-region="resultado"></section>
      <section data-region="mano"></section>
      <section data-region="eleccion"></section>
      <footer class="pie-jugador" data-region="pie"></footer>
      <section data-region="marcador"></section>
      <section data-region="asientos"></section>
    </main>
  `);

  if (!yo) {
    pintar(region(raiz, 'estado'), `<p class="tenue">${TEXTOS.conectando}</p>`);
    return;
  }

  const enJuego = partida.fase !== 'lobby';

  pintar(region(raiz, 'nombre'), `${esc(yo.nombre)} ${TEXTOS.sala} ${esc(partida.codigo)}`);
  pintar(region(raiz, 'estado'), estado(ctx, indice));
  pintar(region(raiz, 'puntas'), puntas(partida));
  pintar(region(raiz, 'resultado'), resultado(partida));
  pintar(region(raiz, 'mano'), partida.fase === 'jugando' ? mano(ctx, indice) : '');
  pintar(region(raiz, 'eleccion'), eleccion(ctx));
  pintar(region(raiz, 'pie'), pie(ctx, indice));
  pintar(region(raiz, 'marcador'), enJuego ? marcador(partida) : '');
  pintar(region(raiz, 'asientos'), enJuego && partida.fase === 'jugando' ? asientos(partida) : '');
}
