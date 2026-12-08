# NOVA Store

Catálogo de productos hecho con Angular para la prueba técnica de Programador Web y Diseñador Jr. (TecniScan).

- **Sitio publicado:** https://nova-store-gt.netlify.app/
- **Repositorio:** https://github.com/FernandoSic/nova-store
- **Datos:** [DummyJSON](https://dummyjson.com/products)

## Decisiones de diseño

1. **Identidad:** la N del logo es la imagen del hero; el ámbar solo marca acentos (botón Buscar y puntos) y nunca va como texto.
2. **Catálogo:** en cada tarjeta manda la foto, y el precio en color primario es el dato que más destaca.
3. **Búsqueda:** busca mientras escribes; la carga, los errores y la falta de resultados tienen su propio diseño.
4. **Idioma:** la interfaz está en español; traduje los valores fijos (categorías y disponibilidad) y dejé los nombres y las descripciones en inglés, como vienen de la API.
5. **Responsive:** la grilla va de 2 a 4 columnas entre 360 y 1920 px; los textos se leen bien sobre cada color (contraste WCAG AA) y el foco del teclado siempre se ve.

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
