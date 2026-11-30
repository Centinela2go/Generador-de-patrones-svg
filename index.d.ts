/* Tipos del punto de entrada (`svg-fill-patterns`): la API completa. */

export * from './fillPattern.js';
export * from './hatchPattern.js';

import * as fillPattern from './fillPattern.js';
import * as hatchPattern from './hatchPattern.js';

declare const fillPatterns: typeof fillPattern & typeof hatchPattern;
export default fillPatterns;
