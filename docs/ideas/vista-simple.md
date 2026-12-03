# Idea en pausa: vista simple para jugadores

[Claude Code · 2026-12-03]

**Estado:** en pausa. No es un plan aprobado y no tiene número. Giuliano prefirió retocar primero la interfaz actual, antes de rehacer la pantalla desde cero. Si se retoma, se hace el plan con el siguiente número libre y se pide su OK.

## Qué es
Una vista más tranquila para los jugadores, porque la app de hoy les resulta ruidosa al entrar. La vista completa no se borra: se llega con un botón.

## Lo que ya decidió Giuliano
- Vista simple para jugadores, más un botón a la vista completa.
- Pantalla de inicio al entrar.
- Los jugadores usan compu y celular. Cada uno lleva su propio diseño: no sirve la misma columna angostada.
- Incluir una versión chica del Cyberware, porque le gusta cómo está en la página.
- Cuerpo humano más realista, en la línea del menú de 2077, con arte original.
- Colores de CEMK en A y B: fondo negro, amarillo y verde. En la maqueta son `#F5E400` y `#82D236`, y el rojo queda solo para daño y fallos.

## Los tres estilos de la maqueta
| Estilo | Compu | Celular |
|---|---|---|
| A, D&D Beyond | La ficha entera en una pantalla | Una tarjeta por arma y pestañas |
| B, COMP/CON | Cuerpo, chance por distancia y resultado a la vista | Mira con la chance y el resultado en el mismo lugar |
| C, Acciones | Lista de acciones con teclado | Cuatro botones grandes |

Recomendación de Claude Code: B, con los cuatro botones grandes de C en el inicio.

## Qué falta decidir
- El estilo: A, B o C.
- Qué les cuesta más a los jugadores: crear el PJ, atacar o encontrar cosas.
- Qué roles juegan, para saber qué herramientas de rol entran.

## Por qué abruma la app hoy
- Hay 13 pestañas. Sin mesa, el modo es `local-open` y se ven también las del GM (`canSeeGmOnly` en `store/gmAccess.ts`).
- Combate tiene unos 240 botones. En el celular ocupa unas 6 pantallas.
- Abre en Combate, con la ficha de muestra y el centro vacío (`activeCenterModules`).
- Tema, era y Flash of Luck están siempre en el encabezado (`TopHudBar.tsx`).

## Archivos
- Maqueta: [`vista-simple/maqueta-v4.html`](vista-simple/maqueta-v4.html). Se abre con doble clic. Usa un personaje inventado y no guarda nada.
- En línea, privada de Giuliano: https://claude.ai/artifact/CDN1bz16k9qJAY5yj6o2Go
- Fuentes: `vista-simple/fuentes/`. `body3d.js` modela el cuerpo, `parts.py` lo separa en partes y `build_v4.py` arma la página.
- Versiones anteriores: carpeta `ui-test` de `D:\Documentos\CP RED TEST ANTIGRAVITY`.
