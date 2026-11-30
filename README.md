# svg-fill-patterns

Generador de **patrones de relleno SVG** (rayado, cruces, puntos, ladrillo, grava, bosque…) pensado para usarlos como `fill-pattern` de polígonos en **MapLibre GL JS**, o en cualquier SVG.

No tiene dependencias y genera el SVG **como texto**, así que funciona en el navegador, en Node y en workers. Solo la función `patternImage` necesita el DOM.

## Instalación

```bash
npm install svg-fill-patterns
```

Para usarlo con `<script>` (sin bundler), sirve cualquier CDN:

```html
<script src="https://unpkg.com/svg-fill-patterns/fillPattern.js"></script>
<script src="https://unpkg.com/svg-fill-patterns/hatchPattern.js"></script>
```

## Uso

### ESM / TypeScript

```js
import { patternSvg, getPatternNames, createHatchPatternSvg } from 'svg-fill-patterns';

const svg = patternSvg({ pattern: 'hatch', spacing: 8, size: 1, angle: 45, color: '#c00' });
const nombres = getPatternNames(); // ['hatch', 'cross', 'dot', ...]
```

### CommonJS

```js
const { patternSvg, patternImage } = require('svg-fill-patterns');
```

### Navegador con `<script>`

Los dos archivos registran funciones globales; `hatchPattern.js` necesita que `fillPattern.js` esté cargado antes:

```html
<script src="fillPattern.js"></script>
<script src="hatchPattern.js"></script>
<script>
    document.querySelector('svg').innerHTML = patternSvg({ pattern: 'dot', spacing: 12, color: '#06c' });
</script>
```

## Integración con MapLibre GL JS

`map.addImage` no acepta SVG como texto: hay que convertirlo a una `Image` con `patternImage`.

```js
import maplibregl from 'maplibre-gl';
import { patternImage } from 'svg-fill-patterns';

const opciones = { pattern: 'gravel', color: '#7a7a7a' };
const pixelRatio = window.devicePixelRatio || 1;

const imagen = await patternImage(opciones, pixelRatio);
if (!map.hasImage('relleno-grava')) {
    map.addImage('relleno-grava', imagen, { pixelRatio });
}

map.addLayer({
    id: 'zonas',
    type: 'fill',
    source: 'zonas',
    paint: { 'fill-pattern': 'relleno-grava', 'fill-opacity': 0.8 }
});
```

Al cambiar de patrón usa un id de imagen nuevo y elimina el anterior en `map.once('idle', ...)` (no de inmediato): MapLibre hace un fundido entre ambos y, si borras antes, avisa de imagen faltante.

## API

| Función | Devuelve |
|---|---|
| `getPatternNames()` | Lista de nombres del catálogo (40 patrones). |
| `getPatternParams(name)` | Qué parámetros aplica ese patrón: `{ spacing, size, angle }`. |
| `getPattern(options)` | Copia de la definición del patrón ya ajustada a las opciones. |
| `getHatchGeometry(options)` | Geometría (celda, líneas, desplazamientos) de un rayado o unas cruces. |
| `renderPatternSvg(pat, color?)` | Texto SVG a partir de una definición de patrón. |
| `patternSvg(options)` | Texto SVG del patrón pedido. |
| `patternImage(options, pixelRatio?)` | `Promise<HTMLImageElement>` listo para `map.addImage` (solo navegador). |
| `createHatchPatternSvg(options)` | Texto SVG de un rayado o unas cruces (`cross: true`). |

### Opciones

- `pattern`: nombre del patrón (obligatorio; ver `getPatternNames`).
- `spacing`: separación entre elementos, en px (por defecto 10).
- `size`: grosor de línea o radio, según el patrón.
- `angle`: ángulo en grados.
- `color`: color de trazo y relleno (por defecto `#000`).

Solo `hatch`, `cross`, `dot`, `circle`, `square` y `tile` aplican `spacing`, `size` y `angle`; el resto usa su geometría fija y solo cambia con `color`. `getPatternParams(name)` indica qué admite cada uno. `hatch` acepta cualquier ángulo; los demás solo distinguen 0° de «distinto de 0°».

## Ejemplo completo

En el repositorio, `ejemplo.html` muestra una zonificación ficticia de 6 zonas con su leyenda y un editor al hacer clic, y `index.html` un banco de pruebas con todos los controles.

## Licencia

MIT © Orlando Cana
