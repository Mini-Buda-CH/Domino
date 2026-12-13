// Cadena de fichas con dos puntas. Cada pieza guarda su cara izquierda y derecha

import { valores } from '../fichas/fichas.js';

export const LADOS = ['izquierda', 'derecha'];

export function extremos(cadena) {
  if (cadena.length === 0) {
    return null;
  }

  return {
    izquierda: cadena[0].a,
    derecha: cadena[cadena.length - 1].b,
  };
}

// Lados donde entra la ficha. En mesa vacía entra en cualquiera
export function lados(cadena, id) {
  const puntas = extremos(cadena);

  if (!puntas) {
    return ['izquierda'];
  }

  const caras = valores(id);

  return LADOS.filter((lado) => caras.includes(puntas[lado]));
}

export function colocar(cadena, id, lado) {
  const [x, y] = valores(id);
  const puntas = extremos(cadena);

  if (!puntas) {
    return [{ id, a: x, b: y }];
  }

  if (!lados(cadena, id).includes(lado)) {
    return null;
  }

  if (lado === 'izquierda') {
    const pieza = x === puntas.izquierda ? { id, a: y, b: x } : { id, a: x, b: y };

    return [pieza, ...cadena];
  }

  const pieza = x === puntas.derecha ? { id, a: x, b: y } : { id, a: y, b: x };

  return [...cadena, pieza];
}

export function tieneJugada(cadena, mano) {
  return mano.some((id) => lados(cadena, id).length > 0);
}

// Hay que preguntar el lado solo si entra en ambos y el resultado cambia
export function hayQueElegir(cadena, id) {
  const puntas = extremos(cadena);

  return lados(cadena, id).length === 2 && puntas.izquierda !== puntas.derecha;
}
