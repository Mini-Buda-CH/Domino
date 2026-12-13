// Ayudas para armar HTML de las vistas

import { valores } from '../fichas/fichas.js';

export function esc(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function logo(clase = '') {
  return `<img class="logo ${clase}" src="assets/logo/logo-blanco.png" alt="Mini Buda" />`;
}

// Iconos en trazo, sin emojis
const TRAZOS = {
  salir: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  proyector: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  cambiar: '<path d="M7 4v16M7 20l-4-4M7 20l4-4M17 20V4M17 4l-4 4M17 4l4 4"/>',
  pasar: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};

export function icono(nombre) {
  return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[nombre]}</svg>`;
}

// Posición de los puntos en una mitad de 100 por 100
const PUNTOS = {
  0: [],
  1: [[50, 50]],
  2: [[25, 25], [75, 75]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[25, 25], [75, 25], [25, 75], [75, 75]],
  5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
  6: [[25, 25], [75, 25], [25, 50], [75, 50], [25, 75], [75, 75]],
  7: [[25, 25], [75, 25], [25, 50], [50, 50], [75, 50], [25, 75], [75, 75]],
  8: [[25, 20], [75, 20], [25, 40], [75, 40], [25, 60], [75, 60], [25, 80], [75, 80]],
  9: [[25, 25], [50, 25], [75, 25], [25, 50], [50, 50], [75, 50], [25, 75], [50, 75], [75, 75]],
  10: [[25, 14], [75, 14], [25, 32], [75, 32], [25, 50], [75, 50], [25, 68], [75, 68], [25, 86], [75, 86]],
  11: [[20, 20], [80, 20], [20, 40], [80, 40], [20, 60], [80, 60], [20, 80], [80, 80], [50, 30], [50, 50], [50, 70]],
  12: [[20, 20], [50, 20], [80, 20], [20, 40], [50, 40], [80, 40], [20, 60], [50, 60], [80, 60], [20, 80], [50, 80], [80, 80]],
};

function mitad(valor, dx, dy, horizontal) {
  // Con muchos puntos se achican para que no se toquen
  const radio = valor >= 8 ? 7 : 9;

  return PUNTOS[valor]
    .map(([x, y]) => {
      const [px, py] = horizontal ? [y, x] : [x, y];

      return `<circle cx="${px + dx}" cy="${py + dy}" r="${radio}"/>`;
    })
    .join('');
}

// Ficha en SVG. Vertical: a arriba. Horizontal: a a la izquierda
export function ficha(a, b, { vertical = false, clase = '' } = {}) {
  const ancho = vertical ? 100 : 200;
  const alto = vertical ? 200 : 100;
  const segunda = vertical ? mitad(b, 0, 100, false) : mitad(b, 100, 0, true);
  const linea = vertical ? '<line x1="14" y1="100" x2="86" y2="100"/>' : '<line x1="100" y1="14" x2="100" y2="86"/>';

  return `
    <svg class="ficha ${vertical ? 'vertical' : 'horizontal'} ${clase}" viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="Ficha ${a} y ${b}">
      <rect class="cara" x="3" y="3" width="${ancho - 6}" height="${alto - 6}" rx="14"/>
      <g class="division">${linea}</g>
      <g class="puntos">${mitad(a, 0, 0, !vertical)}${segunda}</g>
    </svg>
  `;
}

export function fichaPorId(id, opciones) {
  const [a, b] = valores(id);

  return ficha(a, b, opciones);
}

export function reverso(clase = '') {
  return `<span class="reverso ${clase}" aria-hidden="true"></span>`;
}

// Barra del tiempo por turno
export function barraTiempo(estado, ahora) {
  if (!estado.config.tiempo || estado.fase !== 'jugando') {
    return '';
  }

  const total = estado.config.tiempo * 1000;
  const pasado = Math.min(total, Math.max(0, ahora - estado.turnoDesde));

  return `<div class="tiempo" aria-hidden="true"><span style="animation-duration: ${total}ms; animation-delay: -${pasado}ms"></span></div>`;
}

// Solo repinta si el HTML cambió, para no cortar animaciones
const ultimo = new WeakMap();

export function pintar(elemento, html) {
  if (!elemento || ultimo.get(elemento) === html) {
    return;
  }

  ultimo.set(elemento, html);
  elemento.innerHTML = html;
}

export function esqueleto(raiz, nombre, html) {
  if (raiz.dataset.vista === nombre) {
    return;
  }

  raiz.dataset.vista = nombre;
  raiz.innerHTML = html;
}

export function region(raiz, clave) {
  return raiz.querySelector(`[data-region="${clave}"]`);
}
