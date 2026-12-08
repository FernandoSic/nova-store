# NOVA Store

Catálogo de productos hecho con Angular para la prueba técnica de Programador Web y Diseñador Jr. (TecniScan).

- **Sitio publicado:** https://nova-store-gt.netlify.app/
- **Repositorio:** https://github.com/FernandoSic/nova-store
- **Datos:** [DummyJSON](https://dummyjson.com/products)

## Decisiones de diseño

1. **Identidad:** la N del isotipo es el gráfico del hero y su punto ámbar se repite como motivo; como botón, el ámbar solo está en «Buscar», y nunca va como texto sobre blanco por contraste.
2. **Catálogo:** la foto es la protagonista de cada tarjeta, el precio en color primario es el dato que más destaca y la categoría lleva el punto ámbar del logo.
3. **Búsqueda:** el buscador está en el hero y en el header, y busca mientras escribes. La carga, los errores y la falta de resultados tienen diseño propio.
4. **Contenido:** traduje las categorías y la disponibilidad; los nombres y las descripciones quedan en inglés, como vienen de la API. El detalle suma marca y valoración; dejé fuera descuento, garantía y envío porque no hay compra.
5. **Responsive y accesibilidad:** de 360 a 1920 px la grilla pasa de 2 a 3 y 4 columnas, con contraste AA, foco visible y animaciones que respetan «reducir movimiento».

## Capturas

<table>
  <tr>
    <th>Escritorio</th>
    <th>Celular</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/catalogo-escritorio.png" alt="Catálogo en escritorio: hero con la N del isotipo, buscador y tarjetas de productos" height="360"></td>
    <td align="center"><img src="docs/catalogo-movil.png" alt="Catálogo en celular: hero, buscador y tarjetas en dos columnas" height="360"></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/detalle-escritorio.png" alt="Detalle de producto en escritorio: galería a la izquierda y la información a la derecha" height="360"></td>
    <td align="center"><img src="docs/detalle-movil.png" alt="Detalle de producto en celular: galería, categoría, nombre, valoración, precio y disponibilidad" height="360"></td>
  </tr>
</table>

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
- Publicado en Netlify (`netlify.toml`): cualquier ruta, como `/product/5`, carga la app directamente.

## Detalles técnicos

- **El estado del catálogo vive en un servicio** (`CatalogStore`), no en el componente: al volver del detalle se conservan los productos cargados y la posición del scroll.
- **La búsqueda en vivo** espera a que dejes de escribir (`debounce`) y usa `switchMap`, así una respuesta vieja nunca pisa a la más reciente.
- **El 404 y el error de red son estados distintos:** un producto que no existe muestra «Producto no encontrado»; una falla de conexión ofrece «Reintentar».
- **Las pruebas cubren la lógica delicada:** la búsqueda (caracteres especiales y paginación), el flujo de resultados y la diferencia entre 404 y error.

## Estructura

```
src/app/
├── core/            servicio de la API, estado del catálogo y de la búsqueda, modelos y traducciones
├── catalog/         página del catálogo: tarjeta de producto y su skeleton
├── product-detail/  página de detalle
├── layout/          header y footer
└── shared/          logo, isotipo, buscador y mensajes de estado
```
