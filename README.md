# NOVA Store

Catálogo de productos con reserva para recoger en tienda, hecho con Angular para la prueba técnica de Programador Web y Diseñador Jr. (TecniScan).

## Prueba técnica II

- **Sitio v2:** https://nova-store-v2-gt.netlify.app/
- **Rama:** https://github.com/FernandoSic/nova-store/tree/feature/segunda-prueba
- **Cambios respecto de la v1:** https://github.com/FernandoSic/nova-store/compare/v1.0...feature/segunda-prueba
- **Sitio v1 (intacto, tag `v1.0`):** https://nova-store-gt.netlify.app/
- **Repositorio:** https://github.com/FernandoSic/nova-store · **Datos:** [DummyJSON](https://dummyjson.com/products)

### Decisiones de diseño (v2)

1. **Tarjeta:** cada producto lleva su botón «Reservar»; en el celular la tarjeta es horizontal, así se ven más productos y el botón queda a mano.
2. **Detalle:** precio, disponibilidad y reserva van juntos en una caja que en el celular se vuelve una barra fija; si está agotado, el precio pasa a gris y no se puede reservar.
3. **Reservación:** dos pasos («Cuándo» y «Tus datos») con un resumen en vivo al lado; los días cerrados o llenos y las horas ocupadas se ven, pero no se pueden elegir, y el flujo cierra con un código y un comprobante para guardar.
4. **Ámbar:** marca la acción que lleva a reservar (Reservar y recoger, Confirmar reserva y Buscar), siempre con texto oscuro para cumplir el contraste.
5. **Disponibilidad simulada y probada:** sin backend, se calcula a partir del producto y la fecha, así que recargar muestra lo mismo; respeta el horario de la tienda y los feriados de Guatemala, y tiene pruebas unitarias.

## Capturas (v2)

<table>
  <tr>
    <th>Escritorio</th>
    <th>Celular</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/catalogo-escritorio.png" alt="Catálogo en escritorio: hero con la N del isotipo, buscador y tarjetas con el botón Reservar" height="360"></td>
    <td align="center"><img src="docs/catalogo-movil.png" alt="Catálogo en celular: hero, buscador y tarjetas horizontales con el botón Reservar" height="360"></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/detalle-escritorio.png" alt="Detalle en escritorio: foto a la izquierda y la caja de precio, disponibilidad y reserva a la derecha" height="360"></td>
    <td align="center"><img src="docs/detalle-movil.png" alt="Detalle en celular: foto, nombre y la barra con el precio y el botón Reservar" height="360"></td>
  </tr>
</table>

### Reservación en tres pasos

<table>
  <tr>
    <th>1. Cuándo</th>
    <th>2. Tus datos</th>
    <th>3. Confirmada</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/reserva-escritorio-paso1.png" alt="Paso 1 en escritorio: días con cerrados y llenos, horas tachadas y el resumen de la reserva" height="180"></td>
    <td align="center"><img src="docs/reserva-escritorio-paso2.png" alt="Paso 2 en escritorio: nombre, teléfono y el resumen con el nombre ya puesto" height="180"></td>
    <td align="center"><img src="docs/reserva-escritorio-confirmacion.png" alt="Reserva confirmada en escritorio: código de reserva, resumen y Guardar comprobante" height="180"></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/reserva-movil-paso1.png" alt="Paso 1 en celular: días y horas para recoger" height="360"></td>
    <td align="center"><img src="docs/reserva-movil-paso2.png" alt="Paso 2 en celular: nombre y teléfono" height="360"></td>
    <td align="center"><img src="docs/reserva-movil-confirmacion.png" alt="Reserva confirmada en celular: código de reserva, resumen y Guardar comprobante" height="360"></td>
  </tr>
</table>

## Proceso de diseño

Mi proceso es wireframe → mockup → código.

En la v1 hice el wireframe en Figma solo del catálogo, que era la pantalla principal. Los mockups los generé en HTML con apoyo de IA y pulí el diseño final en código.

En la v2 cada pantalla que cambió (catálogo, detalle y la reservación nueva) partió de un mockup en HTML, hecho con apoyo de IA, que validé antes de programarla.

<table>
  <tr>
    <th>Wireframe v1</th>
    <th>Resultado v1</th>
    <th>Mockup v2</th>
    <th>Resultado v2</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/proceso/v1-1-wireframe-catalogo.png" alt="Wireframe del catálogo hecho en Figma" height="200"></td>
    <td align="center"><img src="docs/proceso/v1-2-final-catalogo-escritorio.png" alt="Catálogo de la v1 en escritorio" height="200"></td>
    <td align="center"><img src="docs/proceso/v2-2-mockup-catalogo-escritorio.png" alt="Mockup en HTML del catálogo de la v2" height="200"></td>
    <td align="center"><img src="docs/catalogo-escritorio.png" alt="Catálogo de la v2 en escritorio" height="200"></td>
  </tr>
</table>

Todos los mockups, incluidos los interactivos, están en [`docs/proceso/`](docs/proceso/).

## Decisiones de diseño (v1)

1. **Identidad:** la N del logo es la imagen del hero; el ámbar solo marca acentos (botón Buscar y puntos) y nunca va como texto.
2. **Catálogo:** en cada tarjeta manda la foto, y el precio en color primario es el dato que más destaca.
3. **Búsqueda:** busca mientras escribes; la carga, los errores y la falta de resultados tienen su propio diseño.
4. **Idioma:** la interfaz está en español; traduje los valores fijos (categorías y disponibilidad) y dejé los nombres y las descripciones en inglés, como vienen de la API.
5. **Responsive:** la grilla va de 2 a 4 columnas entre 360 y 1920 px (en la v2, de 1 a 4); los textos se leen bien sobre cada color (contraste WCAG AA) y el foco del teclado siempre se ve.

## Cómo correrlo

Requiere Node 20.19 o superior.

```bash
npm install
npm start        # http://localhost:4200
npm test         # pruebas unitarias (Vitest)
npm run build    # compilación de producción en dist/nova-store/browser
```

## Tecnología

- Angular 22: componentes standalone, signals y control de flujo `@if` / `@for`.
- CSS propio, sin librería de componentes: los colores de la paleta están definidos como variables en `src/styles.scss`.
- Publicado en Netlify (`netlify.toml`): cualquier ruta, como `/product/5/reservar`, carga la app directamente.

## Detalles técnicos

- **El estado del catálogo vive en un servicio** (`CatalogStore`), no en el componente: al volver del detalle se conservan los productos cargados y la posición del scroll.
- **La búsqueda en vivo** espera a que dejes de escribir (`debounce`) y usa `switchMap`, así una respuesta vieja nunca pisa a la más reciente.
- **El 404 y el error de red son estados distintos:** un producto que no existe muestra «Producto no encontrado»; una falla de conexión ofrece «Reintentar».
- **La disponibilidad es una función pura** (`pickupDays(productId, now)`): un hash del producto y la fecha decide qué horas están ocupadas, y las fechas se arman en hora local, no con `toISOString()`, que en Guatemala (UTC−6) adelanta un día después de las 18:00.
- **Validadores propios:** `personName` rechaza un nombre hecho solo de espacios (que `Validators.required` acepta) y `guatemalaPhone` pide 8 dígitos, con `+502`, espacios, guiones, paréntesis o puntos opcionales.
- **El paso de la reservación va en la URL** (`?paso=2`), así el atrás del navegador vuelve al paso 1; si se entra a `?paso=2` sin día ni hora, se corrige a `?paso=1`. Un producto agotado no se puede reservar ni desde la tarjeta, ni desde el detalle, ni escribiendo la URL.
- **«Volver» con historial** (`injectBack`): si detrás hay páginas de la app, retrocede y conserva el scroll; si se entró directo por un enlace, navega dentro de la app en vez de sacar al usuario.
- **La flecha «Volver arriba»** del catálogo existe desde la v1.
- **Las pruebas cubren la lógica delicada:** la búsqueda (caracteres especiales y paginación), el flujo de resultados, la diferencia entre 404 y error, la disponibilidad (horario, feriados, días llenos y el cambio de año), los validadores y el flujo de la reservación (cambiar de día, errores, la URL del paso y «Volver»).

## Estructura

```
src/app/
├── core/            servicio de la API, estado del catálogo y de la búsqueda, modelos y traducciones
├── catalog/         página del catálogo: tarjeta de producto y su skeleton
├── product-detail/  página de detalle
├── reservation/     página de reservación: disponibilidad simulada y validadores
├── layout/          header y footer
└── shared/          logo, isotipo, buscador, mensajes de estado y «Volver» con historial (back.ts)
```
