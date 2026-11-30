/* ==========================================================================
 * hatchPattern.js
 *
 * API dedicada para generar patrones de rayado (líneas paralelas) y de
 * cruces. Sustituye a la antigua `createMinSvgHatchPattern` de index.html.
 *
 * Requiere que `fillPattern.js` se cargue ANTES (usa `getHatchGeometry` y
 * `renderPatternSvg`). No depende del DOM: devuelve el SVG como texto.
 * ========================================================================== */

/* Dependencias de `fillPattern.js`.
 * - Navegador con <script>: llegan como globales (hay que cargar fillPattern.js antes).
 * - Node/CommonJS o bundler: se cargan con `require` la primera vez que se usan. */
var hatchDeps = null;

function getHatchDeps() {
    if (hatchDeps) return hatchDeps;
    if (typeof getHatchGeometry === 'function' && typeof renderPatternSvg === 'function') {
        hatchDeps = { getHatchGeometry: getHatchGeometry, renderPatternSvg: renderPatternSvg };
        return hatchDeps;
    }
    if (typeof require === 'function') {
        hatchDeps = require('./fillPattern.js');
        return hatchDeps;
    }
    throw new Error('createHatchPatternSvg necesita que fillPattern.js esté cargado antes.');
}

/**
 * Crea el SVG (texto) de un patrón de líneas paralelas o de cruces.
 *
 * @param {Object}  [options]
 * @param {number}  [options.spacing=10]   Separación entre líneas (px).
 * @param {number}  [options.angle=0]      Ángulo en grados (0 = vertical, 90 = horizontal).
 * @param {number}  [options.size=4]       Grosor de la línea en px (0 = sin línea).
 * @param {string}  [options.color='#000'] Color de la línea.
 * @param {boolean} [options.cross=false]  Si es true dibuja cruces (ortogonales o a 45°).
 * @returns {string} SVG con `xmlns` y `viewBox`, listo para usar como imagen.
 *
 * @example
 * createHatchPatternSvg({ spacing: 8, angle: 45, size: 2, color: '#c00' });
 */
function createHatchPatternSvg(options) {
    var deps = getHatchDeps();
    options = options || {};
    var geometry = deps.getHatchGeometry({
        spacing: options.spacing,
        // En modo cruz solo se admite ortogonal (0°) o diagonal (45°), como en `patternSvg`
        angle: options.cross ? (options.angle ? 45 : 0) : options.angle,
        size: options.size,
        cross: options.cross === true
    });
    return deps.renderPatternSvg(geometry, options.color);
}

/* Export para Node/CommonJS y bundlers. Con <script> en el navegador no se
 * ejecuta (no existe `module`), así que `createHatchPatternSvg` sigue siendo global. */
if (typeof module === 'object' && module !== null && module.exports) {
    module.exports = { createHatchPatternSvg: createHatchPatternSvg };
}
