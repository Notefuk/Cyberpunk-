// Colores de la app por tema. [Claude Code · 2026-12-03]
// Las vistas escriben los colores a mano (bg-[#121319], text-[#38bdf8], text-cyan-400…). En vez de tocar cada una,
// este plugin cambia cada hex del CSS por una variable y define acá cuánto vale en cada tema:
//   - Neo-Red: los colores originales, sin cambios.
//   - En CEMK y Danger Gal: los fondos, bordes y grises azulados pasan a negro y gris neutro.
//   - En CEMK (edgerunners_2077): amarillo y verde de los libros, rojo solo para daño y fallos.
//   - En la versión Night City (body[data-nc]): vino, rojo y celeste, en cualquier tema. [Claude Code · 2026-12-04]
// Sacando el plugin de vite.config.ts, la app vuelve a los colores de antes.
import type { Plugin } from 'vite';

type Kind = 'text' | 'bg' | 'line';
type Rgb = [number, number, number];

const CEMK = '[data-app-theme="edgerunners_2077"]';
const NOT_NEO_RED = ':not([data-app-theme="neo_red"])';

const NEUTRAL = { 50: '#fafaf5', 100: '#f3f4ec', 200: '#e6e8dc', 300: '#cfd2c2', 400: '#b0b4a1', 500: '#989c88', 600: '#75796a', 700: '#3d4033', 800: '#26281f', 900: '#161812', 950: '#0b0c09' };
const GREEN = { 50: '#f4fde8', 100: '#e8fad2', 200: '#d2f3ab', 300: '#b3e87a', 400: '#97dc4e', 500: '#82d236', 600: '#4c8619', 700: '#3d6b14', 800: '#2b4c10', 900: '#1f370c', 950: '#121f07' };
const YELLOW = { 50: '#fffde6', 100: '#fffac2', 200: '#fcf48f', 300: '#f9ee60', 400: '#f7e92f', 500: '#f5e400', 600: '#b8ab00', 700: '#857b00', 800: '#575100', 900: '#3a3600', 950: '#201e00' };

/** Paletas de Tailwind que se reemplazan. Violeta queda como está: es el sello de los homebrew. Rojo y rosa avisan daño. */
const NAMED: Array<[string[], Record<number, string>, string]> = [
  [['slate', 'gray', 'zinc'], NEUTRAL, NOT_NEO_RED],
  [['purple', 'fuchsia', 'indigo', 'pink'], NEUTRAL, CEMK],
  [['cyan', 'sky', 'blue', 'teal', 'emerald', 'green', 'lime'], GREEN, CEMK],
  [['amber', 'yellow', 'orange'], YELLOW, CEMK]
];

const parse = (hex: string): Rgb => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;

function toHsl([r, g, b]: Rgb): [number, number, number] {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const min = Math.min(x, y, z);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return [h * 60, s, l];
}

const hsl = (h: number, s: number, l: number) => `hsl(${h} ${Math.round(s * 100)}% ${Math.round(l * 1000) / 10}%)`;

/** Gris neutro para los azulados. Devuelve null si el color tiene tono propio. */
export function neutralFor(hex: string, kind: Kind): string | null {
  const [h, s, l] = toHsl(parse(hex));
  const cool = h > 170 && h < 285;
  if (s > 0.02 && !cool && s > 0.16) return null;
  if (cool && s > (l < 0.22 ? 0.6 : 0.34)) return null;
  if (l > 0.93) return null;
  if (kind === 'bg' && l < 0.3) return l < 0.05 ? '#000000' : hsl(72, 0.1, Math.max(0.025, l * 0.72 - 0.012));
  if (kind === 'line' && l < 0.4) return hsl(72, 0.1, Math.max(0.1, l * 0.82));
  // Los grises de texto suben un poco para leerse sobre negro.
  if (kind === 'text') return l < 0.2 ? '#0b0c09' : hsl(70, 0.08, Math.max(0.58, l));
  return hsl(70, 0.08, l);
}

/** Color de CEMK para los que tienen tono propio. */
export function cemkFor(hex: string, kind: Kind): string | null {
  if (hex === 'dc2626') return YELLOW[500]; // el rojo de la marca pasa a ser el amarillo de la acción principal
  if (hex === 'b91c1c' && kind === 'bg') return YELLOW[300]; // su hover
  const [h, s, l] = toHsl(parse(hex));
  if (s < 0.16) return null;
  if (kind === 'text' && l < 0.25) return NEUTRAL[950]; // letra oscura sobre botón lleno
  const textL = kind === 'text' ? Math.max(l, 0.5) : l;
  if (h >= 345 || h < 15) return null;
  if (h < 70) return l > 0.38 && l < 0.62 ? YELLOW[500] : hsl(56, 0.95, textL);
  if (h < 255) return l > 0.38 && l < 0.58 ? GREEN[500] : hsl(90, l < 0.3 ? 0.5 : 0.63, textL);
  if (h < 345) return kind === 'text' ? NEUTRAL[300] : l < 0.3 ? hsl(72, 0.1, l * 0.7) : NEUTRAL[700];
  return null;
}

const NC = 'body[data-nc]';
const NC_INK = { 50: '#fff5f3', 100: '#ffe9e6', 200: '#ffe3df', 300: '#ffcdc7', 400: '#ff9d95', 500: '#e88f88', 600: '#c27a74', 700: '#6b2f31', 800: '#421b20', 900: '#250e14', 950: '#14070c' };
const NC_CYAN = { 50: '#e9feff', 100: '#d3fcff', 200: '#b3faff', 300: '#8cf8ff', 400: '#5ef6ff', 500: '#5ef6ff', 600: '#3fd6df', 700: '#1b7f86', 800: '#11535a', 900: '#0c363c', 950: '#08222a' };
const NC_YELLOW = { 50: '#fffbeb', 100: '#fff4cc', 200: '#ffeaa3', 300: '#ffdf7a', 400: '#ffd34d', 500: '#ffd34d', 600: '#e0b22e', 700: '#8a6a14', 800: '#5a4410', 900: '#3a2c0c', 950: '#221a08' };
const NC_NAMED: Array<[string[], Record<number, string>]> = [
  [['slate', 'gray', 'zinc'], NC_INK],
  [['purple', 'fuchsia', 'indigo', 'pink', 'cyan', 'sky', 'blue', 'teal', 'emerald', 'green', 'lime'], NC_CYAN],
  [['amber', 'yellow', 'orange'], NC_YELLOW]
];

/** Color de la versión Night City: celeste para lo activo, amarillo para avisos, vino y rosado para fondos y letra. */
export function nightCityFor(hex: string, kind: Kind): string {
  if (hex === 'dc2626') return kind === 'bg' ? NC_CYAN[400] : kind === 'text' ? '#ff7d73' : '#ff5d52';
  if (hex === 'b91c1c') return NC_CYAN[200];
  const [h, s, l] = toHsl(parse(hex));
  if (neutralFor(hex, kind)) {
    if (kind === 'text') return l < 0.2 ? NC_INK[950] : l > 0.72 ? NC_INK[200] : l > 0.5 ? NC_INK[400] : NC_INK[500];
    if (kind === 'bg') return l < 0.3 ? hsl(347, 0.48, 0.025 + l * 0.45) : NC_INK[700];
    return l < 0.4 ? hsl(4, 0.55, 0.14 + l * 0.7) : NC_INK[600];
  }
  const yellow = h >= 15 && h < 70 && s > 0.1;
  const scale = yellow ? NC_YELLOW : NC_CYAN;
  if (kind === 'text') return l < 0.25 ? NC_INK[950] : l > 0.78 ? scale[200] : scale[400];
  if (l > 0.35) return scale[400];
  return hsl(yellow ? 42 : 186, 0.5, kind === 'bg' ? l * 0.7 : Math.max(0.24, l));
}

const DECL = /(^|[;{\s])((?:background|border|outline|text-decoration|caret|accent)(?:-[a-z-]+)?|color|fill|stroke|--tw-gradient-(?:from|via|to)|--tw-ring-color|--tw-shadow-color)(\s*:\s*)([^;{}]*#[0-9a-fA-F]{3,8}[^;{}]*)/g;
const kindOf = (prop: string): Kind => (prop === 'color' || prop === 'fill' || prop === 'stroke' ? 'text' : /^(background|--tw-gradient|--tw-shadow)/.test(prop) ? 'bg' : 'line');

/** Al compilar, Tailwind escribe los colores con transparencia (bg-[#38bdf8]/40) como oklab(…). Vuelven a hex para poder traducirlos. */
const hexFromOklab = (css: string) => css.replace(/oklab\(([\d.]+)% (-?[\d.]+(?:e-?\d+)?) (-?[\d.]+(?:e-?\d+)?)\s*\/\s*([\d.]+)(%?)\)/g, (_m, L, A, B, alpha, pct) => {
  const [l, a, b] = [Number(L) / 100, Number(A), Number(B)];
  const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z, -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z, -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z]
    .map((v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
  return `#${[...rgb, Number(alpha) / (pct ? 100 : 1)].map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('')}`;
});

export function applyThemeColors(css: string): string {
  const used = new Map<string, [string, Kind]>();
  const out = hexFromOklab(css).replace(DECL, (_m, pre: string, prop: string, colon: string, value: string) => {
    const kind = kindOf(prop);
    const next = value.replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g, (full, raw: string) => {
      const long = (raw.length === 3 ? [...raw].map((c) => c + c).join('') : raw).toLowerCase();
      const hex = long.slice(0, 6);
      if (!neutralFor(hex, kind) && !cemkFor(hex, kind)) return full;
      const name = `--c-${kind}-${hex}`;
      used.set(name, [hex, kind]);
      const ref = `var(${name}, #${hex})`;
      return long.length === 8 ? `color-mix(in srgb, ${ref} ${Math.round((parseInt(long.slice(6), 16) / 255) * 100)}%, transparent)` : ref;
    });
    return pre + prop + colon + next;
  });

  const base: string[] = [];
  const cemk: string[] = [];
  const nc: string[] = [];
  for (const [name, [hex, kind]] of used) {
    nc.push(`${name}:${nightCityFor(hex, kind)}`);
    const n = neutralFor(hex, kind);
    if (n) base.push(`${name}:${n}`);
    else cemk.push(`${name}:${cemkFor(hex, kind)}`);
  }
  for (const [families, scale, where] of NAMED) {
    for (const f of families) for (const [step, value] of Object.entries(scale)) (where === NOT_NEO_RED ? base : cemk).push(`--color-${f}-${step}:${value}`);
  }
  for (const [families, scale] of NC_NAMED) for (const f of families) for (const [step, value] of Object.entries(scale)) nc.push(`--color-${f}-${step}:${value}`);
  return `${out}\nhtml:root${NOT_NEO_RED}{${base.join(';')}}\nhtml:root${CEMK}{${cemk.join(';')}}\n${NC}{${nc.join(';')}}\n`;
}

export function themeColors(): Plugin {
  return {
    name: 'cpr-theme-colors',
    enforce: 'pre',
    transform(code, id) {
      if (!id.split('?')[0].endsWith('/src/index.css')) return null;
      return { code: applyThemeColors(code), map: null };
    }
  };
}
