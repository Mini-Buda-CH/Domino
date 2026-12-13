// Sonidos cortos del proyector con Web Audio, sin archivos

let contexto = null;

// Frecuencia en Hz y duración en segundos de cada nota
const NOTAS = {
  ficha: [[880, 0.05]],
  paso: [[196, 0.14]],
  dominada: [[523, 0.1], [659, 0.1], [784, 0.22]],
  cierre: [[330, 0.14], [247, 0.26]],
};

// El navegador solo deja sonar tras un toque
export function activarSonido() {
  contexto ??= new AudioContext();
  contexto.resume();
}

export function sonar(nombre) {
  if (!contexto || !NOTAS[nombre]) {
    return;
  }

  let inicio = contexto.currentTime;

  for (const [frecuencia, duracion] of NOTAS[nombre]) {
    const oscilador = contexto.createOscillator();
    const volumen = contexto.createGain();

    oscilador.type = 'triangle';
    oscilador.frequency.value = frecuencia;

    volumen.gain.setValueAtTime(0.25, inicio);
    volumen.gain.exponentialRampToValueAtTime(0.001, inicio + duracion);

    oscilador.connect(volumen).connect(contexto.destination);
    oscilador.start(inicio);
    oscilador.stop(inicio + duracion);

    inicio += duracion;
  }
}
