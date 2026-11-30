/* Tipos de `hatchPattern.js` (generados a mano, sin build). */

/** Opciones de `createHatchPatternSvg`. */
export interface HatchPatternOptions {
    /** Separación entre líneas, en px. Por defecto 10. */
    spacing?: number;
    /** Ángulo en grados (0 = vertical, 90 = horizontal). Por defecto 0. */
    angle?: number;
    /** Grosor de la línea en px (0 = sin línea). Por defecto 4. */
    size?: number;
    /** Color de la línea. Por defecto '#000'. */
    color?: string;
    /** Si es true dibuja cruces (ortogonales o a 45°). */
    cross?: boolean;
}

/** Crea el SVG (texto) de un rayado o de unas cruces. */
export declare function createHatchPatternSvg(options?: HatchPatternOptions): string;
