// Fichas del juego doble seis

export const MAXIMO = 6;

// Juego y fichas por jugador según cuántos juegan
export const REPARTOS = [
  { hasta: 4, maximo: 6, fichas: 7 },
  { hasta: 6, maximo: 9, fichas: 8 },
  { hasta: 8, maximo: 9, fichas: 6 },
  { hasta: 10, maximo: 9, fichas: 5 },
  { hasta: 12, maximo: 12, fichas: 7 },
];

export function reparto(jugadores) {
  return REPARTOS.find((fila) => jugadores <= fila.hasta) ?? REPARTOS[REPARTOS.length - 1];
}

export function idFicha(a, b) {
  return a <= b ? `${a}-${b}` : `${b}-${a}`;
}

export function valores(id) {
  return id.split('-').map(Number);
}

export function puntos(id) {
  const [a, b] = valores(id);

  return a + b;
}

export function esDoble(id) {
  const [a, b] = valores(id);

  return a === b;
}

export function sumarMano(mano) {
  return mano.reduce((total, id) => total + puntos(id), 0);
}

export function crearJuego(maximo = MAXIMO) {
  const fichas = [];

  for (let a = 0; a <= maximo; a++) {
    for (let b = a; b <= maximo; b++) {
      fichas.push(idFicha(a, b));
    }
  }

  return fichas;
}

export function barajar(lista, azar = Math.random) {
  const copia = [...lista];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));

    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
}

// Doble más alto de una lista, o null si no hay
export function dobleMayor(lista) {
  const dobles = lista.filter(esDoble);

  dobles.sort((x, y) => puntos(y) - puntos(x));

  return dobles[0] ?? null;
}
