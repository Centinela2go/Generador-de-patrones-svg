/* ==========================================================================
 * index.js
 *
 * Punto de entrada CommonJS (`require('svg-fill-patterns')`).
 * Junta la API de `fillPattern.js` y `hatchPattern.js` en un solo objeto.
 * No se usa en el navegador: allí se cargan los dos scripts con <script>.
 * ========================================================================== */

var fillPattern = require('./fillPattern.js');
var hatchPattern = require('./hatchPattern.js');

module.exports = Object.assign({}, fillPattern, hatchPattern);
