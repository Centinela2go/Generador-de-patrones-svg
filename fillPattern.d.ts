/* Tipos de `fillPattern.js` (generados a mano, sin build). */

/** Definición de un patrón del catálogo: una celda que se repite. */
export interface PatternDefinition {
    /** Ancho de la celda en px. */
    width: number;
    /** Alto de la celda en px. */
    height: number;
    /** Polilíneas: pares x,y consecutivos. */
    lines?: number[][];
    /** Círculos: [cx, cy, r]. */
    circles?: number[][];
    /** Desplazamientos [dx, dy] en los que se repite cada línea. */
    repeat?: number[][];
    /** Grosor del trazo; `false`/`0` = sin trazo. */
    stroke?: number | false;
    /** Si es true, los caminos se rellenan. */
    fill?: boolean;
}

/** Opciones de `patternSvg`, `patternImage` y `getPattern`. */
export interface PatternOptions {
    /** Nombre del patrón (ver `getPatternNames`). */
    pattern: string;
    /** Separación entre elementos, en px. Por defecto 10. */
    spacing?: number;
    /** Grosor de línea o radio, según el patrón. */
    size?: number;
    /** Ángulo en grados. */
    angle?: number;
    /** Color de trazo y relleno. Por defecto '#000'. */
    color?: string;
}

/** Opciones de `getHatchGeometry`. */
export interface HatchGeometryOptions {
    /** Separación entre líneas, en px. Por defecto 10. */
    spacing?: number;
    /** Ángulo en grados (0 = vertical, 90 = horizontal). */
    angle?: number;
    /** Grosor de la línea en px (0 = sin línea). Por defecto 4. */
    size?: number;
    /** Dibuja la otra familia de líneas (cruces). */
    cross?: boolean;
}

/** Geometría de un rayado o unas cruces. */
export interface HatchGeometry {
    width: number;
    height: number;
    lines: number[][];
    repeat: number[][];
    stroke: number;
}

/** Qué parámetros aplica realmente cada patrón. */
export interface PatternParams {
    spacing: boolean;
    size: boolean;
    /** `false` = el ángulo no se usa; `'toggle'` = solo 0° vs distinto de 0°; `'continuous'` = cualquier ángulo. */
    angle: false | 'toggle' | 'continuous';
}

/** Catálogo completo de patrones, indexado por nombre. */
export declare const patterns: Record<string, PatternDefinition>;

/** Lista los nombres de patrón disponibles. */
export declare function getPatternNames(): string[];

/** Indica qué opciones admite un patrón. */
export declare function getPatternParams(name: string): PatternParams;

/** Calcula la geometría de un `hatch` o un `cross`. */
export declare function getHatchGeometry(options?: HatchGeometryOptions): HatchGeometry;

/** Devuelve una copia del patrón ya ajustada a las opciones (no muta el catálogo). */
export declare function getPattern(options: PatternOptions): PatternDefinition;

/** Convierte una definición de patrón en texto SVG. */
export declare function renderPatternSvg(pat: PatternDefinition, color?: string): string;

/** Devuelve el patrón como texto SVG. */
export declare function patternSvg(options: PatternOptions): string;

/**
 * Solo navegador: devuelve una `Image` lista para `map.addImage`.
 * Requiere el DOM (lib "dom" en tsconfig).
 */
export declare function patternImage(options: PatternOptions, pixelRatio?: number): Promise<HTMLImageElement>;
