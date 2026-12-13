# Manual de reglas del dominó y sus principales variantes

Versión: 1.0  
Fecha de consulta documental: 5 de diciembre de 2026  
Idioma: español  
Ámbito: dominó occidental de fichas de dos extremos; juego clásico, reglas por parejas y variantes seleccionadas.

## Resumen ejecutivo

El dominó designa tanto un conjunto de fichas como una familia de juegos. El formato clásico doble seis tiene 28 fichas distintas, con valores del blanco al seis. La versión por parejas más extendida en las fuentes consultadas enfrenta a cuatro personas, con siete fichas cada una y sin pozo de robo.

El objetivo de una mano suele ser colocar todas las fichas antes que los demás o ganar por el criterio de cierre. Sin embargo, no todas las modalidades premian lo mismo: algunas suman los tantos del rival; otras incluyen también las fichas del compañero; All Fives puntúa durante el juego; Tren Mexicano y Pata de Gallina acumulan penalizaciones y buscan el total más bajo.

Este manual desarrolla un perfil clásico por parejas y distingue el reglamento FED consultado, bloqueo individual, robo, All Fives, Tren Mexicano, Pata de Gallina, dominó cubano y variantes puertorriqueñas. Añade ejemplos, configuración de partidas, representación de fichas y casos de prueba para software.

Fuentes principales: Pagat, instrucciones Parker Brothers alojadas por Hasbro, reglamento de la Federación Española de Dominó fechado el 5 de mayo de 2007 y guías específicas de fabricantes o distribuidores. Se utiliza además Dominó Prime para mostrar que dos reglamentos deportivos pueden puntuar de manera diferente. El reglamento FED se identifica por su fecha: no se afirma que sea la última versión vigente en toda competición.

Las reglas se resumen con redacción original. Las etiquetas [S01]–[S14] remiten a la trazabilidad documental al final.

## Índice

1. [Alcance y elección de modalidad](#1-alcance-y-elección-de-modalidad)
2. [Fichas, palos y conjuntos](#2-fichas-palos-y-conjuntos)
3. [Conceptos comunes](#3-conceptos-comunes)
4. [Preparación y reparto](#4-preparación-y-reparto)
5. [Colocación y extremos](#5-colocación-y-extremos)
6. [Pasar, robar y bloqueo](#6-pasar-robar-y-bloqueo)
7. [Dominó clásico por parejas](#7-dominó-clásico-por-parejas)
8. [Perfil FED y contraste deportivo](#8-perfil-fed-y-contraste-deportivo)
9. [Dominó de bloqueo individual](#9-dominó-de-bloqueo-individual)
10. [Dominó de robo](#10-dominó-de-robo)
11. [All Fives](#11-all-fives)
12. [Muggins y Five Up](#12-muggins-y-five-up)
13. [Tren Mexicano](#13-tren-mexicano)
14. [Pata de Gallina](#14-pata-de-gallina)
15. [Dominó cubano](#15-dominó-cubano)
16. [Doscientos, Quinientos y premios regionales](#16-doscientos-quinientos-y-premios-regionales)
17. [Otras variantes y límites](#17-otras-variantes-y-límites)
18. [Sistemas de puntuación](#18-sistemas-de-puntuación)
19. [Ejemplos resueltos](#19-ejemplos-resueltos)
20. [Conducta e información](#20-conducta-e-información)
21. [Incidencias](#21-incidencias)
22. [Conteo y razonamiento](#22-conteo-y-razonamiento)
23. [Comparación de modalidades](#23-comparación-de-modalidades)
24. [Lista de configuración](#24-lista-de-configuración)
25. [Modelo para software](#25-modelo-para-software)
26. [Casos de prueba](#26-casos-de-prueba)
27. [Glosario](#27-glosario)
28. [Diferencias documentales](#28-diferencias-documentales)
29. [Trazabilidad documental](#29-trazabilidad-documental)

## 1. Alcance y elección de modalidad

Antes de jugar, especificar conjunto, jugadores, parejas, reparto, salida, obligación de colocar, robo, tratamiento de dobles y sistema de puntuación. Decir únicamente «dominó» no resuelve esas decisiones.

El documento se centra en fichas occidentales que contienen cada pareja no ordenada una sola vez. No desarrolla dominó chino, mahjong, juegos triangulares ni construcción de cadenas para derribarlas.

Las fuentes describen reglas de fabricantes, recopilaciones tradicionales y reglamentos deportivos. Ninguna debe presentarse como obligatoria para cualquier mesa del mundo. En competición prevalece el reglamento adoptado por el organizador y sus procedimientos de arbitraje. [S01][S02][S03]

### 1.1 Cómo se gana

Distinguir:

- Ganar una mano: normalmente dominar o vencer el cierre.
- Ganar una partida: alcanzar la meta o terminar con mejor marcador según modalidad.
- Ganar una competición: depende de enfrentamientos, clasificación y desempates adicionales.

En All Fives se puede alcanzar la meta antes de vaciar la mano; en Tren Mexicano, ganar un reparto no garantiza terminar con la menor penalización de la sesión. [S05][S06]

## 2. Fichas, palos y conjuntos

### 2.1 Identidad de una ficha

Una ficha tiene dos extremos o mitades con valores enteros no negativos. Se representa [a|b]. En un conjunto estándar, [2|5] y [5|2] son la misma ficha girada, no dos piezas diferentes.

- Doble o mula: valores iguales, como [6|6].
- Mixta: valores distintos, como [2|5].
- Blanca: mitad de valor cero.
- Doble blanca: [0|0].
- Puntos, tantos o pintas: marcas que se suman conforme al juego. [S02][S04]

### 2.2 Palos

El palo de un valor reúne todas las fichas que lo contienen. Una mixta pertenece a dos palos; un doble pertenece a un solo palo, aunque contenga ese valor en ambas mitades.

En doble seis, el palo seis incluye:

```text
[0|6], [1|6], [2|6], [3|6], [4|6], [5|6], [6|6]
```

Son siete fichas, pero hay ocho mitades con valor seis porque el doble aporta dos. No confundir número de fichas con número de apariciones en mitades. [S04]

### 2.3 Cantidades de fichas

En un doble n se incluyen todas las parejas a ≤ b entre cero y n:

\[
N=\frac{(n+1)(n+2)}{2}
\]

| Conjunto | Valores | Fichas | Dobles | Suma de puntos de todas las fichas |
|---|---|---:|---:|---:|
| Doble 6 | 0–6 | 28 | 7 | 168 |
| Doble 9 | 0–9 | 55 | 10 | 495 |
| Doble 12 | 0–12 | 91 | 13 | 1092 |
| Doble 15 | 0–15 | 136 | 16 | 2040 |
| Doble 18 | 0–18 | 190 | 19 | 3420 |

Las cantidades y sumas de la tabla se calcularon enumerando todas las parejas únicas del conjunto. Pagat documenta los conjuntos de doble seis, nueve y doce; las demás filas son la extensión matemática de la misma definición, no una recomendación de modalidad. [S06][S08][S13]

### 2.4 Puntos de una ficha

Salvo excepción del juego, vale a + b:

- [6|4] = diez.
- [5|5] = diez.
- [0|6] = seis.
- [0|0] = cero.

El doble no se duplica otra vez al sumar penalizaciones: [6|6] ya vale doce, no veinticuatro. Las reglas especiales que hacen valer cincuenta al doble blanco deben anunciarse. [S04][S07]

## 3. Conceptos comunes

| Término | Significado |
|---|---|
| Mano | Conjunto de fichas privadas o reparto completo, según contexto |
| Salida | Primera ficha y derecho a colocarla |
| Salidor | Jugador que inicia la mano |
| Cadena, carro o línea | Disposición de fichas conectadas |
| Extremo abierto | Punto habilitado para añadir una ficha |
| Pozo, monte o cementerio | Fichas reservadas de las que puede robarse si se permite |
| Paso | Declaración de no poder colocar conforme al reglamento |
| Dominar | Colocar la última ficha propia |
| Cierre, tranca o bloqueo | Situación terminal sin continuación legal |
| Spinner | Doble que habilita ramas adicionales en ciertas modalidades |
| Tren | Línea individual o común en juegos de trenes |

Un doble colocado transversalmente no se convierte automáticamente en spinner. La orientación gráfica y la capacidad de abrir ramas son conceptos distintos. [S12]

## 4. Preparación y reparto

### 4.1 Comprobar el juego

1. Verificar el conjunto requerido.
2. Contar las fichas y revisar que no falte ni se repita ninguna.
3. Detectar piezas marcadas, dañadas o distinguibles por el reverso.
4. Elegir asientos, parejas y anotador.
5. Mezclar boca abajo sin identificar las caras.
6. Repartir o tomar la cantidad de la modalidad.
7. Mantener privadas las caras y visible la cantidad de fichas cuando el reglamento lo exija. [S02][S04]

### 4.2 Parejas

En cuatro por parejas, los compañeros se sientan enfrente, alternándose con los adversarios. Con doble seis y siete por persona se reparten las veintiocho y no queda pozo. [S01]

### 4.3 No hay reparto universal

- Clásico por parejas: siete cada uno.
- Bloqueo de dos elegido: siete y catorce fuera sin robo.
- Robo de dos elegido: siete y catorce en pozo disponible.
- All Fives de Pagat: nueve con dos jugadores, siete con tres y cinco con cuatro.
- Tren Mexicano: depende del conjunto y perfil.
- Cubano doble nueve elegido: diez por persona y quince fuera. [S01][S03][S05][S06][S08]

### 4.4 Muchos dobles no invalidan por sí mismos

Algunas variantes permiten pedir nuevo reparto por cinco o más dobles; otras no. No existe un derecho universal a cambiar una mano poco conveniente. El perfil cubano consultado incluye esa opción; el clásico base no la activa por defecto. [S01][S08]

## 5. Colocación y extremos

### 5.1 Coincidencia

En los juegos de encaje ordinario, la mitad que toca un extremo debe mostrar el mismo valor. Si el extremo es cinco, puede conectarse [5|2], dejando dos como nuevo valor expuesto.

Si la cadena tiene extremos dos y cinco, una [2|5] puede colocarse por cualquiera de los lados, pero el resultado no es el mismo:

- Sobre el dos: quedan cinco y cinco.
- Sobre el cinco: quedan dos y dos.

La ficha se utiliza una sola vez y une un solo extremo: no cierra un círculo entre ambos lados salvo una regla especial ajena al clásico. [S01][S03]

### 5.2 Dobles

Se suelen poner atravesados para distinguirlos. En dominó clásico mantienen una sola línea con dos extremos generales; no crean cuatro salidas ni conceden otro turno. [S01][S12]

### 5.3 Blanco

Cero es un valor ordinario de encaje: conecta con cero. No es comodín ni permite conectar cualquier número. Algunas modalidades no basadas en igualdad, como Matador, tienen reglas propias. [S03]

### 5.4 Curvas

La cadena puede doblarse para caber en la mesa, preservando conexiones y extremos. No se conectan por accidente dos tramos solo porque se toquen visualmente. El reglamento FED consultado impone una geometría más detallada para competición; no se convierte aquí en requisito de todo juego familiar. [S02]

### 5.5 Obligación de jugar

En el perfil clásico, si hay una ficha legal debe colocarse alguna. No se puede pasar para ocultar voluntariamente que se tiene un número. Cuando hay varias, el jugador elige conforme a las restricciones de la modalidad. [S01]

## 6. Pasar, robar y bloqueo

### 6.1 Pasar no es perder inmediatamente

En bloqueo o por parejas, si no hay encaje se pasa y la mano continúa. Un giro posterior de los extremos puede permitir jugar. [S01][S03]

### 6.2 Robo

Solo existe si el reglamento lo permite. Distinguir:

- Robar hasta obtener una ficha legal.
- Robar una sola ficha y pasar si no sirve.
- Reservar una o más fichas que no se pueden robar.
- No robar ninguna.

No mezclar el robo continuo del Draw elegido con el robo de una sola ficha del Tren Mexicano. [S03][S05][S06]

### 6.3 Cuándo hay bloqueo

Se produce cuando nadie puede realizar una jugada legal y no hay un mecanismo de robo o fase pendiente que pueda resolver la situación.

En clásico por parejas, con toda la mano repartida y sin cambios de tablero durante los pasos, cuatro pases consecutivos verifican el bloqueo. En una implementación puede detectarse antes comprobando todas las manos; no es necesario inventar cuatro animaciones de pase si la partida ya terminó por una dominada. [S01]

### 6.4 Extremos iguales no bastan

Tener cinco y cinco abiertos no demuestra que la mano esté cerrada: puede quedar una ficha con cinco por jugar. Es útil contar las fichas del palo, pero la condición general es ausencia de movimientos legales.

Con pozo o fichas fuera de juego, la explicación del cierre exige además considerar cuáles pueden incorporarse y cuáles no. No usar un único criterio visual para todos los conjuntos y modalidades.

## 7. Dominó clásico por parejas

### 7.1 Perfil de referencia

Se adopta el perfil principal descrito por Pagat:

- Cuatro jugadores; dos parejas enfrentadas.
- Doble seis de 28.
- Siete fichas cada uno; sin pozo.
- Sentido antihorario, hacia la derecha.
- Primera mano de la sesión: sale [6|6] y debe jugarse esa ficha.
- Siguientes manos: el derecho de salida rota hacia la derecha y el salidor elige cualquier ficha.
- Meta: cien puntos o más. [S01]

No se afirma que todas las mesas mexicanas roten de esa forma: la misma fuente documenta variantes donde sale el ganador.

### 7.2 Turno

1. Comprobar los extremos abiertos.
2. Colocar exactamente una ficha legal si se puede.
3. Si no se puede, declarar paso.
4. Continuar con el siguiente participante.
5. No robar ni recibir turno adicional por un doble. [S01]

### 7.3 Dominada

Al colocar la última ficha, gana la mano la pareja de ese jugador. Su compañero no necesita quedarse sin fichas. Se detiene la mano y se cuentan los tantos pendientes según el sistema elegido.

### 7.4 Cierre

Se suman las fichas no jugadas de cada pareja. Gana la pareja con menor suma combinada. No se elige automáticamente al individuo con menos puntos.

Si las dos sumas son iguales, se empata y nadie anota en el perfil principal. La salida siguiente sigue la rotación definida. [S01]

### 7.5 Puntuación base

La pareja ganadora anota únicamente los tantos que conservan los dos rivales, tanto al dominar como al ganar un cierre. No añade los del compañero ni los propios pendientes.

Ejemplo: ganador sin fichas, compañero con catorce y rivales con nueve y doce. La pareja suma veintiuno, no treinta y cinco. [S01]

### 7.6 Meta

Gana quien alcanza o supera cien al liquidar la mano. No se exige llegar exactamente a cien. Otros objetivos son válidos si se pactan, pero deben cambiarse expresamente.

## 8. Perfil FED y contraste deportivo

### 8.1 Documento utilizado

Reglamento de juego y competiciones de la Federación Española de Dominó, fechado el 5 de mayo de 2007 y alojado en una web federativa territorial. Se resume como perfil histórico documentado, no como certificación de la última norma vigente. [S02]

### 8.2 Rasgos básicos

- Cuatro jugadores por parejas.
- Doble seis, siete fichas por persona.
- Primera salida determinada por sorteo de una ficha de cada jugador: mayor suma; si empatan, mayor extremo.
- Después se vuelve a mezclar para repartir.
- La salida rota al jugador de la derecha.
- El salidor no está obligado a abrir con doble seis: el sorteo decide la persona, no una ficha obligatoria de su mano. [S02, artículos 7–8]

### 8.3 Diferencia esencial de tanteo

El artículo 18 suma todas las fichas pendientes de jugar, incluidas las del compañero y las de los adversarios. En cierre se incluyen las de los cuatro jugadores. En empate de cierre se registra cero y pasa la mano. [S02]

Con el ejemplo anterior —compañero catorce, rivales nueve y doce— se anotan treinta y cinco, frente a veintiuno del perfil base Pagat.

### 8.4 Dominó Prime no puntúa igual

El reglamento consultado de Dominó Prime establece en sus artículos 51–52 que la pareja ganadora anota las fichas pendientes de la pareja contraria; para decidir cierre utiliza la suma por parejas. No añade las fichas propias.

Que ambos documentos sean deportivos no elimina su diferencia. Nunca anunciar «reglas oficiales» sin identificar organización, versión y sistema de puntos. [S04]

### 8.5 Procedimientos de competición

El documento FED regula ficha tocada jugable, pensada con una única opción, comunicación, posición de fichas, forma de colocarlas y solución de incidencias. Son reglas operativas del perfil concreto; este manual no reproduce todo su régimen de licencias, sanciones o competición. [S02]

## 9. Dominó de bloqueo individual

### 9.1 Perfil elegido para aprender entre dos

Basado en Block Game de Parker Brothers/Hasbro, con las precisiones locales indicadas:

- Doble seis.
- Dos jugadores, siete fichas cada uno.
- Catorce fichas fuera: no se roban.
- Primera salida con el doble más alto repartido.
- En siguientes manos se alterna el salidor.
- Encaje por igualdad y una ficha por turno.
- Si no hay jugada, paso. [S03]

Si ninguno tiene doble, se acuerda aquí volver a mezclar y repartir como solución educativa; la necesidad de concretar ese caso no convierte esa solución en universal. Masters Traditional Games la utiliza en su perfil Block, aunque con otro reparto inicial. [S14]

### 9.2 Final y tanteo

- Quien coloca todas gana y anota los tantos del contrario.
- Si ambos quedan bloqueados, gana quien tenga menor suma y anota los tantos del rival en el perfil Hasbro.
- Si empatan el mínimo, no se anota.
- Meta sugerida de la fuente: cien o una cantidad menor acordada. [S03]

Otros perfiles puntúan la diferencia al cierre. No sustituir automáticamente «tantos del rival» por «diferencia» sin cambiar de variante.

## 10. Dominó de robo

### 10.1 Perfil elegido

- Dos jugadores con doble seis.
- Siete iniciales por persona.
- Catorce en pozo disponible.
- Salida y encaje como en bloqueo.
- Si no hay encaje en mano, robar hasta obtener una ficha legal o agotar el pozo.
- Al obtener una legal, jugarla y terminar el turno.
- Solo pasar sin encaje cuando ya no queda robo habilitado. [S03]

Para mantener inequívoco este perfil educativo, no se permite robar teniendo una ficha jugable ni seguir robando después de encontrar la primera jugable. La hoja histórica de Hasbro contiene una formulación más permisiva sobre el derecho a robar; esta restricción se declara como elección del perfil, no como cita literal de toda la hoja. [S03]

### 10.2 Final

Se termina al dominar o cuando nadie puede jugar tras agotar el pozo habilitado. El tanteo puede mantenerse como el bloqueo Hasbro de la sección anterior. Definirlo al comenzar; «con robo» solo especifica el mecanismo de incorporación, no todos los puntos.

### 10.3 Una ficha de robo

Existe también el perfil local de robar una sola ficha por turno y pasar si no encaja. Debe llamarse y documentarse por separado: puede producir manos y duraciones diferentes al robo continuo. No se presenta aquí como la regla base Draw de Hasbro.

## 11. All Fives

### 11.1 Perfil elegido

Se adopta All Fives de Pagat, con primer doble spinner y doble seis:

- Dos a cuatro jugadores.
- Dos reciben nueve; tres reciben siete; cuatro reciben cinco.
- El resto forma pozo.
- Con cuatro suele jugarse por parejas.
- Primera salida sorteada; puede jugarse cualquier ficha.
- Si se tiene jugada, debe colocarse.
- Sin jugada, robar hasta una legal o agotar el pozo. [S05]

### 11.2 Puntuar durante el juego

Tras colocar, sumar los extremos que cuentan para puntuación. Si el total positivo es múltiplo de cinco, se anota ese total: cinco, diez, quince, etc.

No se suman todos los puntos de la cadena ni solo los de la ficha recién jugada. No se premia «cero es múltiplo de cinco» con puntos positivos. [S05]

### 11.3 Doble en una punta

Un doble terminal suma ambas mitades mientras no se lo haya continuado. Si un extremo es tres y el otro doble seis, el total es tres más doce: quince.

Cuando se prolonga ese doble, deja de aportar doce y se cuenta el extremo de la ficha que lo continuó. [S05]

### 11.4 Primer doble como spinner

Solo el primer doble habilita ramas. Sus primeras dos conexiones se hacen sobre los lados opuestos de la línea; luego pueden abrirse la tercera y cuarta ramas.

Para la puntuación del perfil Pagat:

1. Al aparecer como doble terminal cuenta sus dos mitades.
2. Tras ocuparse sus dos lados principales, el spinner deja de sumar por sí mismo, aunque existan posiciones todavía habilitadas para abrir ramas.
3. Cuando se inicia una nueva rama se añade su extremo efectivo al total.
4. Se llega a contar dos, tres o cuatro extremos de ramas.
5. Los dobles posteriores no abren ramas, aunque su cuenta terminal use sus dos mitades. [S05]

Es importante separar «conector disponible» y «extremo que suma». No deben contarse todas las caras expuestas del centro de forma indiscriminada.

### 11.5 Puntos finales

Al dominar, el ganador o su equipo suma los tantos del rival o rivales, redondeados al múltiplo de cinco más cercano. En cierre vence la menor suma individual o por equipo, según configuración, y cobra el resto conforme al perfil.

Ejemplos de redondeo de un total entero: dos redondea a cero; tres a cinco; siete a cinco; ocho a diez. No hay empate exacto entre múltiplos de cinco para una cantidad entera de tantos.

En cierre empatado de dos jugadores o cuatro por parejas no se cobran restos en el perfil de Pagat. Tres jugadores requiere su tratamiento específico de reparto del premio; para software conviene desarrollarlo por separado. [S05]

### 11.6 Meta

Pagat indica habitualmente doscientos cincuenta con dos jugadores y doscientos con tres o cuatro. Se termina inmediatamente cuando se alcanza la meta, incluso durante una mano, sin seguir jugando ni contar los restos que todavía quedarían.

Otros reglamentos esperan al final de la mano o exigen exactitud: son opciones distintas. [S05]

## 12. Muggins y Five Up

Los nombres varían entre comunidades y publicaciones. Pagat distingue:

- Muggins: juego de cincos sin spinner.
- All Fives: solo el primer doble es spinner.
- Five Up: todos los dobles son spinners. [S05][S10]

### 12.1 Muggins por omisión de puntos

Algunas reglas permiten reclamar el premio que un jugador no anunció. La hoja histórica Hasbro describe una pérdida del conteo al ser advertido; Masters Traditional Games describe que el adversario puede reclamarlo para sí.

No activar automáticamente un premio por gritar «Muggins» en todo All Fives ni equiparar perder puntos con transferirlos. [S03][S14]

### 12.2 Más ramas no significa misma cuenta

Un juego donde cada doble crea brazos necesita un modelo de tablero ramificado y reglas específicas de puntuación. No basta con permitir más conexiones sobre el tablero clásico y conservar sin revisión la cuenta de dos extremos.

### 12.3 Variantes de catálogo

Domino Rules publica un All Fives de doble nueve y cinco fichas iniciales, con variantes adicionales. Ese perfil no se ha mezclado con el doble seis y reparto Pagat de la sección anterior. [S11]

## 13. Tren Mexicano

### 13.1 Fuente y perfil

Se desarrolla el perfil principal de John McLeod en Pagat, no la variante distinta de Joe Celko publicada en otra página del mismo sitio. El nombre no significa que sus reglas sean idénticas a las del dominó clásico jugado en México. [S06][S09]

- Conjunto doble doce: noventa y una fichas.
- Marcador por jugador y otro para el tren común.
- Trenes individuales desde un doble central o estación.
- Un tren mexicano público.
- Trece manos, con estación de [12|12] a [0|0].
- Gana la menor penalización acumulada. [S06]

### 13.2 Reparto del perfil

| Jugadores | Fichas por jugador |
|---|---:|
| Hasta cuatro | 15 |
| Cinco o seis | 12 |
| Siete u ocho | 10 |
| Nueve o diez | 8 |

El resto es pozo. La página de Celko y algunos fabricantes usan once, no diez, con siete u ocho jugadores. Elegir una tabla; no sumar o alternar ambas. [S06][S09]

### 13.3 Estación

La primera mano empieza con [12|12], la segunda con [11|11], y así hasta blanca. Si nadie tiene el doble requerido, se roba equitativamente hasta encontrarlo según el procedimiento de la fuente.

Pagat ofrece como alternativa práctica separar el doble central antes de mezclar y rotar el primer jugador. Si se usa esa alternativa, anunciarla porque cambia la búsqueda inicial de estación. Si se agota la posibilidad de búsqueda sin extraer la estación, adoptar la repetición expresamente pactada en lugar de inventar una ficha. [S06][S09]

### 13.4 Primer turno especial

Cada jugador construye desde la estación su propio tren y puede colocar tantas fichas consecutivas como desee, respetando coincidencias.

- No juega en tren ajeno en ese primer turno.
- Tampoco inicia todavía el tren mexicano.
- Si no puede iniciar, marca el lugar de su tren y no roba en ese primer turno del perfil elegido.
- Los dobles finales del primer turno no se exigen hasta que todos hayan tenido su primer turno.
- Si alguien usa todas sus fichas en esta fase, los demás completan su primer turno antes de puntuar. [S06]

### 13.5 Turnos normales

Después de la primera vuelta, se juega una ficha por turno, salvo la regla de dobles, en:

1. El tren propio.
2. Un tren ajeno que esté marcado como público.
3. El tren mexicano, que permanece público.

El tren mexicano puede iniciarse desde la segunda vuelta con una ficha que coincida con la estación.

Si no se tiene jugada, robar una sola ficha y jugarla si sirve; si no, pasar y marcar el tren propio. Con pozo vacío, pasar y marcar igualmente. No robar si ya existe jugada legal. [S06]

### 13.6 Quitar marcador

En el perfil McLeod, el marcador de un tren personal se retira cuando su propietario juega sobre su propio tren. Si otro jugador añade una ficha a ese tren, el marcador sigue. Jugar en un tren ajeno no cierra automáticamente el propio.

Otros perfiles retiran el marcador al jugar cualquiera: son variantes distintas. [S06][S09]

### 13.7 Dobles

Desde el segundo turno, colocar un doble obliga a una ficha adicional en el mismo turno. Esa ficha adicional puede ir en cualquier tren permitido, no necesariamente en el doble recién puesto.

- Si vuelve a ser doble, se sigue la secuencia de fichas adicionales.
- Si no hay continuación legal, se roba una y se aplica el paso/marcador cuando corresponda.
- Al terminar el turno, los dobles no satisfechos obligan a los jugadores siguientes a continuarlos antes de jugar en otra parte.
- En este perfil se satisfacen en el orden en que se colocaron.
- Esa obligación permite jugar sobre un doble aunque esté en un tren normalmente privado.
- Un doble ordinario no crea tres ramas como en Pata de Gallina. [S06]

No trasladar aquí el orden inverso de resolución de dobles que describe el perfil Celko. [S09]

### 13.8 Final con doble

En el perfil principal elegido se puede terminar con un doble como última ficha: la mano acaba sin exigir que el ganador robe para cubrirlo. La excepción de completar la primera vuelta sigue aplicándose si la salida ocurrió durante los trenes iniciales. [S06]

### 13.9 Puntuación

Quien se queda sin fichas tiene cero penalización; los demás suman sus tantos restantes. Si se bloquea, todos suman lo que conservan. Tras trece manos gana la menor suma. No dar al ganador de cada mano los tantos ajenos si se ha elegido el sistema negativo. [S06]

## 14. Pata de Gallina

### 14.1 Perfil elegido

Referencia: Chickenfoot de Yellow Mountain Imports, concretando las opciones locales que su guía deja abiertas:

- Doble nueve de cincuenta y cinco fichas.
- Dos a ocho jugadores.
- Estación inicial [9|9], luego descendiendo a [0|0].
- Diez manos.
- Objetivo: menor penalización acumulada. [S07]

### 14.2 Reparto

| Jugadores | Fichas por jugador |
|---|---:|
| 2 | 21 |
| 3 | 14 |
| 4 | 11 |
| 5 | 8 |
| 6 | 7 |
| 7 | 6 |
| 8 | 5 |

El resto forma el pozo. El reparto no es el del Tren Mexicano. [S07]

### 14.3 Centro

La guía admite distinta cantidad de conexiones iniciales. Este manual fija seis conexiones alrededor del doble central como elección explícita de configuración, no como regla universal.

Hasta completar esas seis, solo se juega para llenarlas. Si no se puede, se roba una y se juega si sirve; si no, se pasa. Al completar el centro se continúa por cualquiera de las puntas habilitadas. [S07]

### 14.4 Pata de tres

Al colocar un doble en una rama:

1. Se atraviesa sobre el extremo.
2. Se anuncia el doble conforme al juego.
3. Las tres próximas fichas que se añadan deben conectarse a ese doble formando tres dedos.
4. No se juega en otros extremos hasta completar los tres.
5. Si un jugador no puede, roba una y la coloca si sirve; de lo contrario pasa.
6. Al completar los tres dedos se habilitan sus extremos y se reanuda el juego general. [S07]

No se conceden automáticamente al jugador del doble todos los dedos en el mismo turno. Tampoco basta una sola ficha para satisfacerlo como en Tren Mexicano.

### 14.5 Final y doble blanco

La referencia termina la ronda cuando alguien usa todas sus fichas o nadie puede jugar y el pozo está vacío. El perfil aquí elegido no añade una penalización especial por terminar con doble: otras publicaciones sí la contemplan, por lo que debe anunciarse si se cambia.

Cada jugador suma los tantos que conserva. Doble blanca vale cero en el perfil base; la guía ofrece como opción que valga cincuenta si queda en mano. Esa penalización no se activa silenciosamente. Gana el total más bajo tras diez manos. [S07]

## 15. Dominó cubano

### 15.1 Perfil de referencia Pagat

- Cuatro jugadores por parejas.
- Doble nueve: cincuenta y cinco fichas.
- Diez fichas cada uno.
- Quince quedan fuera y no se roban.
- Sentido antihorario.
- Salida elegida por la pareja que gana el sorteo inicial; puede abrir con cualquier ficha.
- Tras una mano ganada, sale un integrante de la pareja vencedora. [S08]

### 15.2 Desarrollo

Encajar valores iguales sobre una línea de dos extremos. Debe jugarse si hay ficha y se pasa si no. Las quince fichas fuera no constituyen un pozo disponible por el simple hecho de estar boca abajo.

Quien domine hace ganar a su pareja. El perfil permite pedir nuevo reparto si se muestran cinco o más dobles antes de comenzar. [S08]

### 15.3 Cierre: diferencia crucial

En el perfil cubano principal de Pagat, gana la pareja del jugador con menor suma individual restante. No se utiliza automáticamente la menor suma combinada de la pareja.

Ejemplo: pareja A tiene jugadores con cinco y treinta; pareja B con diez y once. El mínimo individual es cinco y gana A, aunque A sume treinta y cinco y B solo veintiuno. [S08]

Otras mesas usan menor total por parejas. Deben identificarse como otro perfil, no corregir el resultado después de ver las fichas.

### 15.4 Puntuar y terminar

La pareja ganadora anota los tantos pendientes de los rivales y juega a cien. Si un cierre empata el mínimo individual entre contrarios, no se anota y sale en la siguiente mano la pareja que no había iniciado la anterior. [S08]

El mismo nombre «cubano» también aparece en descripciones de doble seis con robo. Este apartado desarrolla específicamente el doble nueve por parejas documentado, no todas esas modalidades.

## 16. Doscientos, Quinientos y premios regionales

Referencia: variantes puertorriqueñas recogidas por Pagat. No se pretende imponer un único reglamento a todo Puerto Rico. [S01]

### 16.1 Doscientos

Juego por parejas a doscientos, con un perfil que suma todas las fichas no jugadas. La salida siguiente corresponde al ganador o a un miembro de su pareja según acuerdo. Los criterios de cierre y su empate tienen variantes expresas; deben elegirse antes de iniciar.

### 16.2 Quinientos

Perfil a quinientos con premios por las primeras manos ganadas:

| Mano de la partida | Bono al vencedor |
|---|---:|
| Primera | 100 |
| Segunda | 75 |
| Tercera | 50 |
| Cuarta | 25 |
| Posteriores | 0 |

En la descripción consultada, si una de esas manos termina bloqueada no se cobra el bono correspondiente. No se desplaza necesariamente el bono a otra mano como si la cerrada nunca hubiera existido. [S01]

### 16.3 Capicú

En el perfil de Quinientos citado, la última ficha no es doble y podía colocarse legalmente en cualquiera de las dos puntas antes de jugarla. Da cien puntos adicionales.

Ejemplo: puntas dos y cinco, última ficha [2|5]. Puede salir por ambos extremos. Tener las puntas iguales después de colocar una ficha no es, por sí solo, la definición de este premio. [S01]

### 16.4 Dominao y chuchazo

- Terminar con un doble que sirve en ambas puntas, salvo doble blanca, se denomina dominao en esta descripción y no lleva el bono de capicú.
- Terminar con [0|0], la chucha, da cien por chuchazo en el perfil.
- La fuente recoge una variante que solo premia el chuchazo si antes había blanco en una sola punta.

No atribuir esos cien puntos al dominó clásico base ni afirmar que cualquier capicúa vale lo mismo en todas las comunidades. [S01]

## 17. Otras variantes y límites

### 17.1 Matador

La hoja histórica Hasbro describe un juego donde se conecta formando siete en el contacto, no igualando valores. Por ejemplo, cinco requiere dos. Incluye fichas especiales denominadas matadores, con [0|0] y las mixtas que suman siete.

Se menciona para mostrar que «siempre se emparejan números iguales» no es una ley de toda la familia. Este manual no desarrolla su reglamento completo. [S03]

### 17.2 Dominó de cruz y Longana

Algunas modalidades abren brazos desde un centro; otras asignan un brazo a cada jugador. Longana cubana utiliza doble nueve y tiene reglas propias. Una cruz dibujada no basta para decidir si se juega All Fives, Tren Mexicano o Longana. [S12][S14]

### 17.3 Juegos de quitar o sumar

El material admite solitarios, capturas y juegos de bazas, además de juegos de conectar. El alcance del documento no es una lista exhaustiva de todas las actividades posibles con fichas. [S13]

## 18. Sistemas de puntuación

### 18.1 Preguntas que siempre deben resolverse

1. ¿Quién gana el cierre: individuo o pareja?
2. ¿Se suman solo rivales o todas las manos?
3. ¿Se cobra diferencia de tantos o suma completa?
4. ¿Hay redondeo?
5. ¿Hay puntos durante el juego?
6. ¿El objetivo es sumar más o menos?
7. ¿Se termina al alcanzar meta o al cerrar la ronda?

### 18.2 Comparación numérica

Cierre con pareja A = cinco y trece; pareja B = diez y once:

- Menor total por parejas: A con dieciocho contra veintiuno.
- Solo restos rivales: A anota veintiuno.
- Todos los restos: A anota treinta y nueve.
- Diferencia por parejas, si se pactara: tres.

Son liquidaciones de perfiles distintos. El hecho de ganar la misma mano no hace idéntica la cantidad anotada. [S01][S02][S04]

### 18.3 Mano ganada frente a marcador parcial

En All Fives, perder por dominada puede coexistir con haber sumado más puntos durante la mano. En Tren Mexicano cada uno suma su propia penalización, no un premio positivo al ganador. Registrar por separado resultado de la mano y variación de marcador.

## 19. Ejemplos resueltos

Casos elaborados para aplicar las reglas, no partidas históricas ni simulaciones estadísticas.

### 19.1 Giro de ficha

Punta seis, ficha [2|6]. Se gira para tocar seis con seis; queda dos expuesto. Girarla no cambia su identidad ni sus ocho puntos.

### 19.2 Blanco ordinario

Punta cuatro y ficha [0|3]. No encaja en ese extremo: cero no reemplaza cuatro.

### 19.3 Misma ficha, dos resultados

Puntas dos y cinco, se juega [2|5]. Sobre dos quedan cinco-cinco; sobre cinco quedan dos-dos. El lado es una decisión relevante.

### 19.4 Doble no da turno extra en clásico

Se coloca [4|4]. Juega el siguiente. No se puede añadir [4|1] en el mismo turno por haber puesto mula.

### 19.5 Dominada de pareja

A coloca su última ficha; su compañero conserva [6|5]. Los rivales conservan [2|2] y [3|4]. Gana A con su compañero. Perfil clásico base: once puntos rivales. Perfil FED citado: veintidós incluyendo al compañero.

### 19.6 Cierre individual no equivale a suma de equipo

Pareja A conserva cinco y treinta; B, diez y once. Gana B por menor suma conjunta en clásico, pero A por menor individuo en el cubano elegido.

### 19.7 Robo continuo

Sin encaje con puntas uno y seis. Roba [2|3], después [4|5] y después [0|6]. Debe colocar [0|6] en el perfil Draw elegido; conserva las otras dos.

### 19.8 Robo de una sola ficha

Con idénticas puntas y secuencia, en un perfil de robo único solo toma [2|3] y pasa. No toma las otras dos en ese turno.

### 19.9 All Fives: doble terminal

Una punta es tres y la otra doble seis. Total quince: anota quince el jugador que produjo ese estado. No anota nueve ni la suma de toda la mesa.

### 19.10 Redondeo al final

All Fives, rival con [1|2] = tres: premio de restos redondeado a cinco. Con [1|1] = dos: redondea a cero.

### 19.11 Tren personal marcado

El tren de Ana está marcado. Bruno lo prolonga. En el perfil McLeod el marcador de Ana sigue; se retira cuando Ana juega en su propio tren. La variante que lo retira con cualquier jugador daría otro estado.

### 19.12 Doble pendiente del tren

Queda un doble cuatro no satisfecho al terminar el turno. El siguiente tiene [4|2] y una ficha que serviría en su propio tren: debe satisfacer el doble antes de jugar en otra parte.

### 19.13 Pata de Gallina

Se juega [5|5] sobre una rama. Las tres siguientes colocaciones deben tener cinco y formar los tres dedos. Una sola [5|2] no elimina la obligación de colocar los otros dos.

### 19.14 Capicú

Última ficha [1|6] y puntas uno-seis antes de jugar: cumple la condición no doble del perfil. Última [6|6] y puntas seis-seis no cobra ese mismo bono de capicú.

### 19.15 Cierre empatado

Clásico base: pareja A con doce y ocho; B con quince y cinco. Ambas suman veinte; no hay puntos por cierre. No gana automáticamente quien bloqueó.

## 20. Conducta e información

### 20.1 Sin señas indebidas

En los reglamentos deportivos citados se prohíbe comunicar fichas mediante gestos, miradas, colocación intencionada o formas de golpear. No importar el permiso de señas de mus u otros juegos del manual de baraja española. [S02][S04]

### 20.2 Forma de jugar

Colocar con claridad, respetar el turno y no sugerir información por golpes o cambios artificiales de ritmo. En competición puede exigirse usar siempre la misma mano y una posición uniforme de las fichas. Esas exigencias deben identificarse como parte del reglamento adoptado. [S02][S04]

### 20.3 Pensada

El perfil FED distingue una sola ficha jugable sin elección de lado de situaciones con opciones. No usar una demora falsa como mensaje al compañero ni como forma de consumir tiempo. Los plazos concretos de Dominó Prime son propios de esa organización, no una regla universal del dominó. [S02][S04]

### 20.4 Última ficha

Anunciar «me queda una» no es obligación universal. La variante Celko de Tren Mexicano contempla anuncio y penalización; el perfil principal McLeod seleccionado no incorpora automáticamente ese castigo. Si se desea usarlo, debe pactarse. [S06][S09]

### 20.5 Conteo verificable

Conservar las fichas a la vista tras acabar hasta revisar suma y anotación. No mezclar inmediatamente si todavía se discute el resultado. En competición el procedimiento y aprobación del tanteo están regulados. [S02][S04]

## 21. Incidencias

### 21.1 Ficha mal conectada

Detener el juego y preservar la secuencia. No decidir por costumbre una pérdida automática de toda partida. El perfil FED da opciones de reconstrucción o anulación según el caso y la parte no infractora; otros eventos pueden usar sanciones distintas. [S02]

### 21.2 Pase con jugada legal

Es infracción en el perfil clásico obligatorio. Si se descubre, aplicar el procedimiento acordado sin revelar innecesariamente toda la mano. El artículo 16 FED regula un tratamiento específico. [S02]

### 21.3 Ficha expuesta

No implica necesariamente nuevo reparto de forma automática. Importa si se mostró durante mezcla, antes de salida o durante juego. El artículo 19 FED distingue esos momentos. [S02]

### 21.4 Robo indebido

Si se roba cuando no corresponde o se toman varias en un perfil de una, detenerse antes de incorporar información adicional. Para una mesa familiar conviene definir de antemano corrección y eventual repetición; no devolver selectivamente al pozo las piezas que no convienen.

### 21.5 Conjunto incompleto

Una ficha ausente o duplicada accidentalmente afecta información y legalidad. Comprobar antes del reparto. Si se descubre durante juego, seguir el reglamento de incidencias de la partida; este manual no inventa una sanción universal.

### 21.6 Error de anotación

Distinguir sumar mal una ficha de aplicar el sistema equivocado. Rectificar la suma no resuelve un desacuerdo entre «todos los restos» y «solo rivales» que nunca se definió. Dejar el perfil por escrito antes evita ese conflicto.

## 22. Conteo y razonamiento

### 22.1 Información de un pase

Si un jugador pasa sin robo ante puntas dos y seis en un perfil de jugada obligatoria, no tiene ficha jugable con dos ni seis en ese momento, suponiendo que actuó correctamente.

En un juego con robo puede adquirir después una ficha de esos valores. La inferencia no vale para siempre ni para un juego que permita pasar voluntariamente.

### 22.2 Fichas pendientes

Cada valor aparece en n + 1 fichas distintas de un doble n, contando el doble como una ficha. Distinguir ese dato de las n + 2 mitades que muestran el valor.

Contar «siete fichas de seis» en doble seis es correcto; contar solo siete mitades de seis y deducir agotamiento puede causar errores. Es una propiedad combinatoria del conjunto definido en la sección 2.

### 22.3 Azar y decisiones

La mezcla determina información oculta y reparto; la elección de ficha y extremo cambia las opciones futuras. No es un modelo de resultados independientes como una ruleta ideal: un pase y una ficha jugada aportan información sobre lo que queda.

No se puede asignar una probabilidad fija universal de ganar la siguiente mano sin conocer modalidad, estado y supuestos sobre los jugadores.

### 22.4 No asegurar victorias por una pauta

Salir de doble, guardar blancas o descargar puntos altos pueden ser decisiones relevantes según estado, pero ninguna pauta es una regla universal ni garantiza ganar. El propósito del manual es fijar legalidad y resultados, no vender un sistema infalible.

## 23. Comparación de modalidades

| Modalidad/perfil | Conjunto | Jugadores | Robo | Objetivo de partida |
|---|---|---|---|---|
| Clásico parejas Pagat | Doble seis | 4, dos parejas | No | Sumar meta con restos rivales |
| FED 2007 resumido | Doble seis | 4, dos parejas | No | Sumar meta con todos los restos |
| Bloqueo educativo Hasbro | Doble seis | 2 | No | Sumar puntos de manos |
| Robo educativo | Doble seis | 2 | Hasta ficha legal | Sumar puntos de manos |
| All Fives Pagat | Doble seis | 2–4 | Hasta ficha legal | Puntos de puntas y restos |
| Tren Mexicano McLeod | Doble doce | Según reparto | Una por falta de jugada | Menor penalización en trece manos |
| Pata de Gallina elegido | Doble nueve | 2–8 | Una por falta de jugada | Menor penalización en diez manos |
| Cubano Pagat | Doble nueve | 4, dos parejas | No; quince fuera | Sumar cien; cierre por mínimo individual |
| Quinientos descrito | Doble seis | 4, dos parejas | No | Quinientos con bonos pactados |

«Doble seis» describe el conjunto, no garantiza el mismo juego. Fuentes: [S01]–[S08].

## 24. Lista de configuración

Antes de jugar o crear una mesa digital:

- [ ] Modalidad, fuente y versión identificadas.
- [ ] Conjunto y cantidad de fichas verificados.
- [ ] Jugadores, parejas y sentido definidos.
- [ ] Cantidad inicial y fichas fuera de juego fijadas.
- [ ] Pozo habilitado o prohibido.
- [ ] Salidor inicial y obligación de ficha inicial determinados.
- [ ] Salida de manos posteriores definida.
- [ ] Robo continuo, único o reserva final concretados.
- [ ] Paso permitido solo en las condiciones elegidas.
- [ ] Dobles: orientación, ramas, satisfacción y turno adicional definidos.
- [ ] Cierre: mínimo individual o suma de pareja.
- [ ] Desempate de cierre explícito.
- [ ] Tanteo: solo rivales, todos, diferencia o penalización.
- [ ] Bonos, redondeos y valor especial del doble blanco definidos.
- [ ] Meta, exactitud y momento de terminar fijados.
- [ ] Excepciones de primera vuelta y final con doble establecidas.
- [ ] Señales, anuncios y reloj regulados.
- [ ] Incidencias, abandono y desconexión documentados.

## 25. Modelo para software

Propuesta técnica original derivada de los perfiles, no un estándar normativo.

### 25.1 Identidad y orientación

```json
{
  "id": "set1-2-5",
  "conjunto": 1,
  "a": 2,
  "b": 5,
  "es_doble": false,
  "puntos_base": 7
}
```

Normalizar a ≤ b para la identidad. Guardar la orientación en la colocación, no creando una segunda ficha [5|2].

### 25.2 Configuración de parejas

```yaml
nombre: "Dominó clásico por parejas"
perfil: "Pagat_base_sin_bonos"
conjunto:
  doble_maximo: 6
  numero_fichas: 28
jugadores: 4
parejas:
  A: [0, 2]
  B: [1, 3]
sentido: "antihorario"
reparto:
  fichas_por_jugador: 7
  fichas_fuera: 0
robo:
  habilitado: false
salida:
  primera: "poseedor_del_doble_seis_debe_jugarlo"
  siguientes: "rotacion_derecha_del_salidor_anterior"
  ficha_siguientes: "cualquiera"
jugada:
  una_ficha_por_turno: true
  obligatoria_si_es_legal: true
  dobles_abren_ramas: false
  dobles_dan_turno_extra: false
cierre:
  criterio: "menor_suma_por_pareja"
  empate: "sin_puntos_y_salida_rota"
puntuacion:
  restos: "solo_rivales"
  bonos: []
  doble_blanco: 0
  meta: 100
  requiere_exactitud: false
  comprobar_meta: "al_liquidar_mano"
```

Para usar el perfil FED no basta con cambiar el nombre: hay que cambiar la primera salida, el tanteo y los procedimientos que se adopten.

### 25.3 Modelo del tablero

- Clásico: secuencia con dos extremos efectivos.
- All Fives: grafo con primer spinner, orden de conexiones y extremos puntuables.
- Tren Mexicano: estación, tren por jugador, tren común, marcadores y cola de dobles pendientes.
- Pata de Gallina: grafo con obligación de tres conexiones y centro configurado.

No representar todo como una lista de fichas con dos puntas si la modalidad tiene ramas.

### 25.4 Estado por mano

Registrar:

- Manos privadas, pozo y fichas fuera de juego.
- Fichas colocadas con conexiones y propietario de la jugada.
- Salidor, jugador de turno y fase.
- Pases consecutivos y motivo.
- Obligaciones de dobles.
- Marcadores de trenes.
- Puntos durante juego y puntos finales separados.
- Motivo de término: dominada, bloqueo, meta o sanción.
- Identificador de liquidación para no duplicar puntos.

### 25.5 Algoritmo conceptual de turno clásico

```text
Si la mano ya terminó: rechazar acción.
Si no es el turno: rechazar acción.
Si la acción es colocar:
    verificar posesión, extremo y coincidencia;
    quitar ficha de mano y añadirla al tablero;
    reiniciar contador de pases;
    si la mano del jugador queda vacía: resolver dominada;
    en otro caso: comprobar si procede cierre y avanzar turno.
Si la acción es pasar:
    verificar que no hay ficha legal;
    incrementar pases;
    si todos pasaron sin cambio de tablero: resolver cierre;
    en otro caso: avanzar turno.
```

No aplicar este algoritmo sin adaptar fases y obligaciones a Tren Mexicano o All Fives.

### 25.6 Invariantes

- Cada ficha física está exactamente en una zona.
- La suma de cantidades de zonas conserva el tamaño del conjunto.
- Cada conexión es legal según modalidad.
- El contador de pases se reinicia al cambiar la mesa.
- Las fichas fuera de juego no se roban.
- Un doble no genera ramas si el perfil no lo permite.
- El cálculo de puntos finales usa el criterio de ganador correcto.
- Una mano terminada no acepta movimientos adicionales.
- Los puntos de la misma liquidación se aplican una sola vez.

### 25.7 Información privada

La interfaz de un jugador no debe recibir innecesariamente los valores de manos rivales si el sistema es competitivo. El registro del servidor puede conservar el estado completo para validación y auditoría. Este es un criterio de arquitectura, no una afirmación de que todos los productos existentes lo implementen así.

## 26. Casos de prueba

Propuestos para validar reglas; no representan una simulación ejecutada de partidas.

| ID | Entrada | Resultado esperado |
|---|---|---|
| DO-01 | Generar doble seis | 28 identidades únicas |
| DO-02 | Generar doble nueve | 55 |
| DO-03 | Generar doble doce | 91 |
| DO-04 | [2|5] y [5|2] | Misma identidad |
| DO-05 | Valor [6|6] | 12 |
| DO-06 | Clásico [0|0] pendiente | 0 puntos |
| DO-07 | Clásico, punta seis y [2|6] | Legal y queda dos |
| DO-08 | Punta seis y [0|3] | No encaja |
| DO-09 | Puntas dos-cinco, [2|5] sobre dos | Cinco-cinco |
| DO-10 | Misma ficha sobre cinco | Dos-dos |
| DO-11 | Clásico, doble colocado | No turno extra ni ramas |
| DO-12 | Clásico, paso con ficha legal | Rechazado |
| DO-13 | Parejas siete cada uno | Pozo vacío |
| DO-14 | Block dos, catorce fuera | No se pueden robar |
| DO-15 | Draw elegido, ficha legal en mano | No permite robo voluntario |
| DO-16 | Draw continuo, primera ficha no sirve | Continúa robo si hay pozo |
| DO-17 | Tren, ficha robada no sirve | Paso y marcador conforme al perfil |
| DO-18 | Dominada de un compañero | Termina la mano del equipo |
| DO-19 | Cierre clásico A=5+30, B=10+11 | Gana B |
| DO-20 | Mismo cierre cubano elegido | Gana A |
| DO-21 | Cierre clásico totales iguales | Sin puntos |
| DO-22 | Restos compañero 11; rivales 4+7, domina | Base +11; FED +22 |
| DO-23 | All Fives, extremos tres y doble seis | Puntúa 15 |
| DO-24 | All Fives, restos rivales tres | Redondea a cinco |
| DO-25 | All Fives, restos rivales dos | Redondea a cero |
| DO-26 | All Fives, segundo doble | No nuevo spinner en perfil elegido |
| DO-27 | Tren personal marcado, juega adversario | Marcador permanece en McLeod |
| DO-28 | Tren marcado, juega propietario en él | Quitar marcador |
| DO-29 | Tren con doble obligatorio pendiente | Bloquear otras opciones hasta satisfacerlo |
| DO-30 | Tren, última ficha doble tras primera vuelta | Puede terminar según perfil |
| DO-31 | Tren, varios dobles pendientes | Resolver en orden de colocación del perfil McLeod |
| DO-32 | Pata, un doble posterior | Exige tres dedos |
| DO-33 | Pata, solo un dedo colocado | Obligación sigue activa |
| DO-34 | Cubano, quince fichas fuera | No son pozo |
| DO-35 | Quinientos, última mixta sirve en ambas puntas | Elegible para capicú del perfil |
| DO-36 | Último doble sirve en ambas puntas | No aplicar bono capicú de mixta |
| DO-37 | Reaplicar misma liquidación | No duplicar puntos |
| DO-38 | Una punta repetida aún tiene ficha legal | No declarar cierre por aspecto visual |
| DO-39 | Dominada confirmada | No exigir cuatro pases posteriores |
| DO-40 | Reinicio de interfaz | No mezclar ni revelar manos privadas |

## 27. Glosario

| Término | Explicación |
|---|---|
| Agua | Mezcla de fichas boca abajo en ciertos usos regionales |
| Blanco | Valor cero |
| Bloqueo / cierre / tranca | Fin sin continuación legal, según perfil |
| Boneyard | Pozo de robo |
| Capicú | Premio de salida por ambas puntas con requisitos específicos |
| Carro | Cadena de fichas |
| Cementerio | Pozo o fichas reservadas, según uso; confirmar si son robables |
| Chucha | Doble blanca en determinados usos puertorriqueños |
| Chuchazo | Premio por dominar con chucha bajo reglas regionales |
| Doble | Ficha con valores iguales |
| Dominada | Colocación de la última ficha propia |
| Dominar / pegarse | Quedarse sin fichas por colocación legal |
| Estación / engine | Doble central de una mano de trenes |
| Extremo | Conector habilitado para continuar |
| Ficha mixta | Dos valores diferentes |
| Mano | Fichas privadas o reparto completo |
| Marcador de tren | Indica disponibilidad pública bajo la modalidad |
| Mula | Nombre regional de ficha doble |
| Palo | Fichas que contienen un valor |
| Paso | Declaración de no poder jugar conforme a reglas |
| Pata | Grupo de tres conexiones exigidas sobre un doble |
| Piedra | Ficha de dominó |
| Pintas / pips | Marcas de puntos de las fichas |
| Pozo | Reserva de la que se roba si está habilitada |
| Salida | Derecho de iniciar y primera colocación |
| Salidor | Persona que inicia la mano |
| Satisfacer | Continuar un doble que impone obligación |
| Spinner | Doble habilitado para abrir ramas |
| Tantos | Unidad de recuento o puntuación |
| Tren | Línea que parte de una estación |
| Tren mexicano | Línea pública común en el juego homónimo |

## 28. Diferencias documentales

### 28.1 FED: fecha y alcance

El PDF consultado está fechado en 2007. Se emplea para explicar ese reglamento y su conteo de todos los restos, no para afirmar que sea la edición vigente de cada torneo de 2026. La confirmación de vigencia corresponde a la organización de la competición. [S02]

### 28.2 No hay un único tanteo oficial

Pagat, FED y Dominó Prime no coinciden en todos sus criterios de salida y puntos. Se han definido perfiles y ejemplos que dejan visible la diferencia. [S01][S02][S04]

### 28.3 Cubano: mínimo individual

La descripción principal de Pagat da el cierre al menor individuo, mientras muchas guías divulgativas hablan de menor equipo. Este documento mantiene el criterio de la fuente elegida y advierte que no representa todos los usos cubanos. [S08]

### 28.4 Nombres de All Fives

La hoja Hasbro y otras guías usan Muggins y All Fives con nomenclaturas no idénticas a Pagat. Domino Rules presenta además doble nueve. Se desarrolló el perfil Pagat de primer spinner y doble seis, sin combinarlo con los repartos y puntuaciones de los demás. [S03][S05][S11][S14]

### 28.5 Tren Mexicano

McLeod y Celko discrepan en reparto con siete u ocho, marcadores y orden de satisfacción de varios dobles. El documento usa McLeod para el desarrollo y menciona Celko únicamente como contraste. No atribuye una mezcla de ambos a una regla universal. [S06][S09]

La página Celko contiene un ejemplo aritmético inconsistente sobre fichas restantes con tres jugadores y doble nueve: veintisiete repartidas dejan veintiocho de cincuenta y cinco, no veintisiete. La tabla de conjuntos de este manual se calculó directamente y no reproduce esa cifra.

### 28.6 Pata de Gallina

Las fuentes publicadas varían en centro, penalización del doble blanco y posibilidad de terminar con doble. Se eligió Yellow Mountain Imports con centro configurado expresamente en seis y sin penalidad opcional de cincuenta por doble blanco. No se importó una sanción por salida en doble de otra guía. [S07]

### 28.7 No se afirma exhaustividad

Faltan numerosos juegos regionales y modalidades no conectivas. Los perfiles desarrollados ofrecen una base amplia; no sustituyen los anexos completos de torneo, sistema de sanciones o reglas particulares de una edición comercial.

Las páginas pueden cambiar después de la fecha de consulta. Cuando una mesa usa un perfil local, debe dejarlo escrito y no resolver discrepancias mediante un cambio retroactivo después de ver el resultado.

## 29. Trazabilidad documental

### Reglas generales, parejas y deporte

- [S01] [Pagat — Partnership Dominoes](https://www.pagat.com/domino/line/partnership.html). Clásico por parejas, puntuaciones y variantes puertorriqueñas.
- [S02] [Federación Española de Dominó — Reglamento del juego y competiciones, 5 de mayo de 2007; copia alojada por federación territorial](http://ftdomino.org/wp-content/uploads/2014/01/reglamento-de-juego.pdf). Perfil deportivo y procedimientos.
- [S03] [Parker Brothers / Hasbro — How to Play Dominoes](https://www.hasbro.com/common/instruct/Dominoes.PDF). Hoja histórica de bloqueo, robo, Muggins y otros juegos.
- [S04] [Dominó Prime — Reglamento deportivo y disciplinario](https://dominoprime.com/Reglamento-Deportivo-y-Disciplinario.pdf). Contraste de tanteo y procedimientos propios.

### Variantes específicas

- [S05] [Pagat — All Fives](https://www.pagat.com/domino/cross/all_fives.html). Perfil de primer spinner, extremos puntuables, reparto y meta.
- [S06] [Pagat — Mexican Train, página de John McLeod](https://www.pagat.com/domino/star/mextrain.html). Perfil desarrollado en el manual.
- [S07] [Yellow Mountain Imports — How to Play Chickenfoot Dominoes](https://www.ymimports.com/pages/how-to-play-chickenfoot-dominoes). Reparto, dobles y puntuación.
- [S08] [Pagat — Cuban Dominoes](https://www.pagat.com/domino/line/cuban.html). Doble nueve, fichas fuera, cierre por menor individuo y variantes.
- [S09] [Pagat — Mexican Train, descripción de Joe Celko](https://www.pagat.com/domino/star/mextrain-c.html). Perfil alternativo utilizado para contraste.
- [S10] [Pagat — Fives and Threes Family](https://www.pagat.com/domino/fives_family.html). Clasificación según spinners y nomenclatura.
- [S11] [Domino Rules — All Fives](https://www.dominorules.com/all-fives). Perfil de catálogo con doble nueve y variantes.
- [S12] [Pagat — Domino Connecting Games](https://www.pagat.com/domino/connecting.html). Conexiones, líneas y ramificaciones.
- [S13] [Pagat — Domino Games](https://www.pagat.com/domino/). Familias de juegos y tipos de conjuntos.
- [S14] [Masters Traditional Games — Domino Rules](https://www.mastersofgames.com/rules/dominoes-rules.htm). Bloqueo, robo y cincos como perfiles de juego amistoso.

Las fórmulas, tablas combinatorias, ejemplos construidos, YAML y casos de prueba son elaboración original a partir de las reglas identificadas. No constituyen una certificación de software ni una reproducción íntegra de los reglamentos citados.

## Conclusión

Para jugar al dominó con claridad hay que fijar mucho más que «unir números iguales»: conjunto, salida, robo, dobles, cierre y tanteo cambian el juego y pueden cambiar al ganador de una misma posición.

El perfil clásico por parejas sirve como punto de partida. Bloqueo y robo cambian el acceso a fichas; All Fives cambia el objetivo inmediato de cada colocación; los juegos de trenes y Pata de Gallina cambian la estructura del tablero; las versiones regionales modifican cierres y premios. Mantener esos perfiles separados permite aprender, arbitrar o implementar el juego sin contradicciones.
