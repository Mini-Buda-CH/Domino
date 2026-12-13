// Piezas de la mesa que comparten monitor, proyector y jugador

import { bando, bandos, buscarJugador } from '../partida/partida.js';
import { esDoble, valores, reparto } from '../fichas/fichas.js';
import { esc, ficha, fichaPorId, reverso } from './html.js';

// Textos que ve el usuario
export const TEXTOS = {
  mesaVacia: 'La mesa está vacía',
  sale: 'Sale',
  conMula: 'con la mula',
  equipo: 'Equipo',
  desconectado: 'Desconectado',
  dominada: 'Dominó',
  cierre: 'Cierre',
  empate: 'Empate. Nadie suma',
  suma: 'suma',
  suman: 'suman',
  puntos: 'puntos',
  campeon: 'Ganan la partida',
  campeonSolo: 'Gana la partida',
  jugo: 'jugó',
  paso: 'pasó',
  sinJugadas: 'Todavía no hay jugadas',
  meta: 'Meta',
  mano: 'Mano',
  juego: 'Doble',
  fichasCada: 'fichas cada quien',
};

const NOMBRE_DOBLE = {
  6: 'seis',
  9: 'nueve',
  12: 'doce',
};

// Juego que toca con los jugadores de la sala
export function textoJuego(estado) {
  const { maximo, fichas } = reparto(Math.max(2, estado.jugadores.length));

  return `${TEXTOS.juego} ${NOMBRE_DOBLE[maximo]}, ${fichas} ${TEXTOS.fichasCada}`;
}

const COLORES_ASIENTO = ['verde', 'cielo', 'naranja', 'rosa', 'amarillo', 'lila', 'rojo', 'blanco', 'turquesa', 'coral', 'menta', 'oro'];

// Con muchos asientos las listas van en dos columnas
const MUCHOS = 6;

function claseLista(cuantos) {
  return cuantos > MUCHOS ? 'muchos' : '';
}

// Color por bando: en equipos todo el equipo comparte color
export function colorDe(estado, indice) {
  const color = estado.config.modo === 'equipos' ? COLORES_ASIENTO[indice % 2] : COLORES_ASIENTO[indice];

  return `style="--color-bando: var(--asiento-${color})"`;
}

// Une nombres como Ana, Beto y Caro
export const LISTA = new Intl.ListFormat('es', { type: 'conjunction' });

export function nombreBando(estado, clave) {
  if (estado.config.modo !== 'equipos') {
    return buscarJugador(estado, clave)?.nombre ?? '';
  }

  const nombres = estado.jugadores
    .filter((_, i) => bando(estado, i) === clave)
    .map((jugador) => jugador.nombre);

  return LISTA.format(nombres);
}

function indiceDeBando(estado, clave) {
  return estado.jugadores.findIndex((_, i) => bando(estado, i) === clave);
}

// Cadena en serpentina: las filas de vuelta se leen de derecha a izquierda
export function tablero(estado, minimoPorFila) {
  if (estado.cadena.length === 0) {
    const salidor = estado.jugadores[estado.salidor];
    const mula = estado.salidaObligada ? ` ${TEXTOS.conMula} ${valores(estado.salidaObligada).join(' y ')}` : '';

    return `<div class="tablero vacio"><p class="tenue">${TEXTOS.mesaVacia}. ${TEXTOS.sale} ${esc(salidor?.nombre)}${mula}.</p></div>`;
  }

  // Con cadenas largas crecen las filas para no pasar de cinco
  const porFila = Math.max(minimoPorFila, Math.ceil(estado.cadena.length / 5));
  const filas = [];

  for (let i = 0; i < estado.cadena.length; i += porFila) {
    filas.push(estado.cadena.slice(i, i + porFila));
  }

  const html = filas.map((fila, numero) => {
    const vuelta = numero % 2 === 1;

    const piezas = fila.map((pieza) => {
      const doble = esDoble(pieza.id);
      const [izquierda, derecha] = vuelta ? [pieza.b, pieza.a] : [pieza.a, pieza.b];

      return ficha(izquierda, derecha, { vertical: doble });
    });

    return `<div class="fila-tablero ${vuelta ? 'vuelta' : ''}">${piezas.join('')}</div>`;
  });

  return `<div class="tablero" style="--por-fila: ${porFila}; --filas: ${filas.length}">${html.join('')}</div>`;
}

export function marcador(estado) {
  const filas = bandos(estado).map((clave) => {
    const indice = indiceDeBando(estado, clave);
    const puntos = estado.marcador[clave] ?? 0;
    const avance = Math.min(100, Math.round((puntos / estado.config.meta) * 100));
    const titulo = estado.config.modo === 'equipos' ? `${TEXTOS.equipo} ${clave}` : nombreBando(estado, clave);
    const detalle = estado.config.modo === 'equipos' ? `<small>${esc(nombreBando(estado, clave))}</small>` : '';

    return `
      <li ${colorDe(estado, indice)}>
        <span class="marca-nombre"><strong>${esc(titulo)}</strong>${detalle}</span>
        <span class="marca-puntos">${puntos}</span>
        <span class="marca-barra" style="--avance: ${avance}%"></span>
      </li>
    `;
  });

  return `
    <div class="marcador">
      <p class="etiqueta">${TEXTOS.meta} ${estado.config.meta} · ${TEXTOS.mano} ${estado.numeroMano}</p>
      <ol class="${claseLista(filas.length)}">${filas.join('')}</ol>
    </div>
  `;
}

// Lista de asientos con turno y fichas restantes, nunca sus caras
export function asientos(estado) {
  const filas = estado.jugadores.map((jugador, i) => {
    const cuantas = estado.cuentas?.[jugador.id] ?? 0;
    const enTurno = estado.fase === 'jugando' && estado.turno === i;
    const clases = ['asiento', enTurno ? 'en-turno' : '', jugador.conectado ? '' : 'desconectado'].join(' ');
    const muchos = estado.jugadores.length > MUCHOS;
    const reversos = muchos ? String(cuantas) : Array.from({ length: cuantas }, () => reverso()).join('');
    const pareja = estado.config.modo === 'equipos' ? `<small>${TEXTOS.equipo} ${bando(estado, i)}</small>` : '';
    const estadoRed = jugador.conectado ? '' : `<small>${TEXTOS.desconectado}</small>`;

    return `
      <li class="${clases}" ${colorDe(estado, i)} ${enTurno ? 'aria-current="true"' : ''}>
        <span class="asiento-color"></span>
        <span class="asiento-nombre"><strong>${esc(jugador.nombre)}</strong>${pareja}${estadoRed}</span>
        <span class="asiento-fichas" aria-label="${cuantas} fichas">${reversos}</span>
      </li>
    `;
  });

  return `<ul class="asientos ${claseLista(filas.length)}">${filas.join('')}</ul>`;
}

export function historial(estado) {
  if (estado.historial.length === 0) {
    return `<p class="tenue">${TEXTOS.sinJugadas}.</p>`;
  }

  const lineas = [...estado.historial].reverse().map((entrada) => {
    const nombre = esc(buscarJugador(estado, entrada.jugador)?.nombre);

    if (entrada.tipo === 'paso') {
      return `<li class="paso"><span>${nombre} ${TEXTOS.paso}</span></li>`;
    }

    return `<li><span>${nombre} ${TEXTOS.jugo}</span>${fichaPorId(entrada.ficha, { clase: 'mini' })}</li>`;
  });

  return `<ol class="historial">${lineas.join('')}</ol>`;
}

// Resultado de la mano con las fichas que quedaron a la vista
export function resultado(estado) {
  const fin = estado.resultado;

  if (!fin) {
    return '';
  }

  const ganador = fin.ganador === null ? null : nombreBando(estado, fin.ganador);
  const indice = fin.ganador === null ? -1 : indiceDeBando(estado, fin.ganador);
  const titulo = fin.tipo === 'dominada' ? `${TEXTOS.dominada} ${esc(estado.jugadores[fin.jugadorGanador]?.nombre)}` : TEXTOS.cierre;
  const detalle = ganador === null ? TEXTOS.empate : `${esc(ganador)} ${estado.config.modo === 'equipos' ? TEXTOS.suman : TEXTOS.suma} ${fin.puntos} ${TEXTOS.puntos}`;

  const manos = estado.jugadores.map((jugador, i) => {
    const fichas = (fin.manos[jugador.id] ?? []).map((id) => fichaPorId(id, { clase: 'mini' })).join('');

    return `
      <li ${colorDe(estado, i)}>
        <span class="asiento-color"></span>
        <strong>${esc(jugador.nombre)}</strong>
        <span class="restos">${fichas}</span>
        <span class="marca-puntos">${fin.restos[jugador.id]}</span>
      </li>
    `;
  });

  const campeon = estado.campeon === null ? '' : `<p class="campeon">${estado.config.modo === 'equipos' ? TEXTOS.campeon : TEXTOS.campeonSolo}: ${esc(nombreBando(estado, estado.campeon))}</p>`;

  return `
    <section class="resultado ${fin.tipo}" ${indice >= 0 ? colorDe(estado, indice) : ''}>
      <h2 class="titulo-resultado">${titulo}</h2>
      <p class="cuerpo">${detalle}.</p>
      ${campeon}
      <ul class="manos-finales ${claseLista(manos.length)}">${manos.join('')}</ul>
    </section>
  `;
}
