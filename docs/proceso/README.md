# Proceso de diseño

Cada pantalla que cambia se valida en un mockup antes de programarla. Este commit va antes de cualquier código de la v2, así el historial muestra el orden.

1. **v1, wireframe:** `v1-1-wireframe-catalogo.png`, la estructura del catálogo antes del código.
2. **v1, resultado:** `v1-2-final-*`, las capturas de la v1 publicada (catálogo y detalle, en escritorio y celular), para comparar con la v2.
3. **v2, mockups:** `-escritorio` es la página completa a 1280 px; `-movil` es la primera pantalla de un celular de 390×844, tal como se ve (con las barras fijas abajo).
   - `v2-2-mockup-catalogo-*` y `v2-2-mockup-detalle-*`;
   - `v2-2-mockup-reservacion-paso1-*` (día y hora elegidos), `-paso2-*` (datos) y `-confirmacion-*`.
4. **Código:** la app real está en `src/`. Los mockups no se usan en ella.

## Mockups interactivos (`mockups/`)

Son HTML autocontenidos, con los estilos copiados de la app y un poco de JavaScript solo para simular los estados. Para verlos, abre el archivo en el navegador.

| Mockup | Variantes |
|---|---|
| `catalogo-v2.html` | `?estado=cargando` (skeleton) · `?flecha` (muestra «Volver arriba», que en la app aparece tras bajar dos pantallas) |
| `detalle-v2.html` | `?estado=agotado` · `?estado=cargando` |
| `reservacion.html` | `?estado=elegido` · `cambio-dia` · `datos` · `errores` · `errores-datos` · `confirmado` · `confirmado&print` (comprobante impreso) · `agotado` |

Sin parámetro, la reservación es interactiva: se puede elegir el día y la hora, avanzar al paso 2 y usar el atrás del navegador.
