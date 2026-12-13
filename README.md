# Dominó

Dominó clásico multijugador por salas. Una pantalla proyectada es la mesa, cada celular es la mano de un jugador y el anfitrión lleva la partida desde su laptop. Funciona entre navegadores con P2P (WebRTC por PeerJS), sin servidor propio.

## Cómo se juega

1. En la laptop: **Crear sala**. Aparece un QR y una clave de 5 letras. **Abrir proyector** abre otra ventana para la TV; tócala una vez para pantalla completa y sonido.
2. Cada persona escanea el QR (o escribe la clave) y pone su nombre.
3. El anfitrión elige **Por equipos** (número par, de 4 a 12) o **Individual** (2 a 12), la meta, quién sale después y el tiempo por turno. Los equipos se forman en asientos alternados; puede cambiar a cualquiera de lugar para armarlos.
4. **Iniciar partida**. En la primera mano sale quien tiene el doble más alto repartido.

El juego crece con la mesa:

| Jugadores | Juego | Fichas por jugador |
|-----------|-------|--------------------|
| 2 a 4 | Doble seis (28) | 7 |
| 5 y 6 | Doble nueve (55) | 8 |
| 7 y 8 | Doble nueve (55) | 6 |
| 9 y 10 | Doble nueve (55) | 5 |
| 11 y 12 | Doble doce (91) | 7 |

5. En el celular se toca la ficha que se quiere jugar. Si entra en las dos puntas con resultado distinto, se elige dónde. Las fichas no se iluminan: cada quien piensa su jugada. **Pasar** solo funciona sin jugada.
6. La mano termina por dominada o por cierre. El ganador suma las fichas de sus rivales. Gana la partida quien llega a la meta.

Reglas completas en [docs/requerimientos.md](docs/requerimientos.md) y el manual de referencia en [docs/reglas.md](docs/reglas.md).

## Tecnologías

- HTML, CSS y JavaScript con módulos nativos. Sin compilación.
- [PeerJS](https://peerjs.com/) para la conexión P2P y [qrcode](https://www.npmjs.com/package/qrcode) para el QR, cargados desde jsDelivr con el import map de `index.html`.
- Pruebas con el corredor nativo de Node y una prueba de punta a punta con Playwright.

## Estructura

```
index.html                 página única
manifest.webmanifest       instalación como app
sw.js                      caché sin conexión
assets/logo/               logo e íconos
src/
  main.js                  une red, reglas y vistas
  fichas/fichas.js         juegos doble 6, 9 y 12, reparto, puntos y barajar
  tablero/tablero.js       cadena, puntas y encaje
  partida/partida.js       reglas de la partida (funciones puras)
  red/red.js               conexión P2P
  comun/html.js            ayudas de HTML y fichas en SVG
  comun/mesa.js            mesa, marcador y asientos compartidos
  comun/sonido.js          sonidos del proyector
  inicio/ monitor/ proyector/ jugador/   una vista por carpeta
  estilos/                 tokens, base y componentes
tests/                     pruebas de las reglas
docs/                      requerimientos y reglas
```

## Licencia

MIT. Ver [LICENSE](LICENSE).
