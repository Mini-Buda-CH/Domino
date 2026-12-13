// Portada y perfil antes de entrar a una sala

import { esc, logo } from '../comun/html.js';

// Textos que ve el usuario
const TEXTOS = {
  titulo: 'Dominó',
  lema: 'Una pantalla es la mesa, cada celular es tu mano.',
  crear: 'Crear sala',
  clave: 'Clave de sala',
  unirme: 'Unirme',
  sala: 'Sala',
  nombre: 'Tu nombre',
  entrar: 'Entrar a la mesa',
  volver: 'Volver',
};

function portada(ctx) {
  return `
    <main class="inicio">
      ${logo('logo-grande')}
      <h1 class="titulo">${TEXTOS.titulo}</h1>
      <p class="cuerpo">${TEXTOS.lema}</p>
      <div class="acciones">
        <button class="primario grande" data-accion="crear">${TEXTOS.crear}</button>
        <form class="unirse" data-formulario="unirse">
          <label for="codigo">${TEXTOS.clave}</label>
          <div class="fila">
            <input id="codigo" name="codigo" autocomplete="off" autocapitalize="characters" maxlength="5" placeholder="ABCDE" value="${esc(ctx.codigo)}" required />
            <button class="secundario" type="submit">${TEXTOS.unirme}</button>
          </div>
        </form>
      </div>
    </main>
  `;
}

function perfil(ctx) {
  return `
    <main class="inicio perfil">
      ${logo()}
      <h1 class="titulo">${TEXTOS.sala} ${esc(ctx.codigo)}</h1>
      <form class="formulario" data-formulario="perfil">
        <label for="nombre">${TEXTOS.nombre}</label>
        <input id="nombre" name="nombre" maxlength="20" autocomplete="nickname" value="${esc(ctx.yo.nombre)}" required />
        <button class="primario grande" type="submit">${TEXTOS.entrar}</button>
        <button class="fantasma" type="button" data-accion="volver">${TEXTOS.volver}</button>
      </form>
    </main>
  `;
}

export function montarInicio(raiz, ctx) {
  const nombre = `inicio-${ctx.pantalla}`;

  if (raiz.dataset.vista === nombre) {
    return;
  }

  raiz.dataset.vista = nombre;
  raiz.innerHTML = ctx.pantalla === 'perfil' ? perfil(ctx) : portada(ctx);
}
