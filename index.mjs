/* ==========================================================================
 * index.mjs
 *
 * Punto de entrada ESM (`import { patternSvg } from 'svg-fill-patterns'`).
 * Reexporta la API CommonJS, así que `import` y `require` comparten las
 * mismas funciones y el mismo catálogo `patterns` (no se duplica el módulo).
 * ========================================================================== */

import fillPattern from './fillPattern.js';
import hatchPattern from './hatchPattern.js';

export var patterns = fillPattern.patterns;
export var getPatternNames = fillPattern.getPatternNames;
export var getPatternParams = fillPattern.getPatternParams;
export var getHatchGeometry = fillPattern.getHatchGeometry;
export var getPattern = fillPattern.getPattern;
export var renderPatternSvg = fillPattern.renderPatternSvg;
export var patternSvg = fillPattern.patternSvg;
export var patternImage = fillPattern.patternImage;
export var createHatchPatternSvg = hatchPattern.createHatchPatternSvg;

export default Object.assign({}, fillPattern, hatchPattern);
