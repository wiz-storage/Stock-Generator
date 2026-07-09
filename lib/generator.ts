import type { GeneratedAsset, AssetType } from './types';

/*
 * Procedural mock generator.
 *
 * There is no real AI backend in this MVP, so we synthesise an actual, styled,
 * downloadable vector asset instead of returning a fixed placeholder. Output is
 * deterministic for a given (style, keyword, seed) triple, so the same asset
 * re-renders identically at thumbnail size, preview size and export resolution.
 *
 * - Icons render a tomato mascot transformed by the selected icon style.
 * - Backgrounds render a scattered/organic pattern in the selected style.
 *
 * Every SVG is built so that:
 *   - it can be exported as-is for SVG downloads (strokes preserved for
 *     outline/monoline styles — requirement #2), and
 *   - the paper/background rectangle is optional, so PNG exports omit it and
 *     stay transparent (requirement #1).
 */

// ---------------------------------------------------------------------------
// Deterministic randomness
// ---------------------------------------------------------------------------

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a: number): () => number {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function newSeed(): number {
  // Kept off Math.random-critical paths but fine for a UI seed.
  return Math.floor(Math.random() * 0xffffffff);
}

// ---------------------------------------------------------------------------
// Palette
// ---------------------------------------------------------------------------

const RED = '#EC4B2E';
const RED_DEEP = '#C6351C';
const RED_LIGHT = '#F5836A';
const PINK = '#F7A79E';
const GREEN = '#5DA24A';
const GREEN_DEEP = '#3F7A32';
const GREEN_LIGHT = '#8CC96E';
const DARK = '#3A2A26';
const PAPER = '#FBF3EC';

const ACCENTS = ['#F4B942', '#8FBF9F', '#EFA6B6', '#7FB2D9', '#C6A0E0', '#F19A6C'];

function rot(rng: () => number, arr: string[]): string {
  return arr[Math.floor(rng() * arr.length)];
}

// ---------------------------------------------------------------------------
// Icon: a tomato mascot rendered per style
// ---------------------------------------------------------------------------

interface Piece {
  defs: string;
  body: string;
}

function calyxPath(cx: number, cy: number, outer: number, inner: number): string {
  // 5-point star calyx (the leafy top).
  const pts: string[] = [];
  const start = -Math.PI / 2;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = start + (i * Math.PI) / 5;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r * 0.9).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}

function iconPiece(styleId: string, rng: () => number, uid: string): Piece {
  const accent = rot(rng, ACCENTS);
  const bodyC = 'M200 228 m -132 0 a 132 120 0 1 0 264 0 a 132 120 0 1 0 -264 0'; // ellipse-ish body
  const calyx = calyxPath(200, 120, 66, 26);
  const stem = `<rect x="193" y="70" width="14" height="34" rx="7" fill="${GREEN_DEEP}"/>`;
  const eyes = (c: string, r = 9) =>
    `<circle cx="166" cy="224" r="${r}" fill="${c}"/><circle cx="234" cy="224" r="${r}" fill="${c}"/>`;
  const smile = (c: string, w: number) =>
    `<path d="M174 250 Q200 280 226 250" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const cheeks = `<ellipse cx="150" cy="254" rx="17" ry="10" fill="${PINK}" opacity="0.85"/><ellipse cx="250" cy="254" rx="17" ry="10" fill="${PINK}" opacity="0.85"/>`;

  const defs: string[] = [];
  let filterAttr = '';

  switch (styleId) {
    case 'outline': {
      const s = RED;
      const body = `
        <g fill="none" stroke="${s}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round">
          <path d="${bodyC}"/>
          <path d="${calyx}" stroke="${GREEN}"/>
          ${stem.replace('fill=', 'fill="none" stroke="'+GREEN_DEEP+'" data-x=')}
          <path d="M174 250 Q200 280 226 250"/>
          <circle cx="166" cy="224" r="7" fill="${s}"/>
          <circle cx="234" cy="224" r="7" fill="${s}"/>
        </g>`;
      return { defs: '', body };
    }
    case 'monoline': {
      const s = DARK;
      const body = `
        <g fill="none" stroke="${s}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
          <path d="${bodyC}"/>
          <path d="${calyx}"/>
          <path d="M174 250 Q200 280 226 250"/>
          <circle cx="166" cy="224" r="6" fill="${s}"/>
          <circle cx="234" cy="224" r="6" fill="${s}"/>
        </g>`;
      return { defs: '', body };
    }
    case 'filled':
    case 'flat': {
      const soft = styleId === 'flat';
      const body = `
        <g>
          <path d="${bodyC}" fill="${soft ? RED : RED}"/>
          ${stem}
          <path d="${calyx}" fill="${soft ? GREEN_LIGHT : GREEN}"/>
          ${eyes(DARK)}${smile(DARK, 7)}${cheeks}
          <circle cx="242" cy="196" r="20" fill="#ffffff" opacity="${soft ? 0 : 0.35}"/>
        </g>`;
      return { defs: '', body };
    }
    case 'rounded': {
      const body = `
        <g>
          <path d="${bodyC}" fill="${RED_LIGHT}"/>
          ${stem}
          <path d="${calyx}" fill="${GREEN_LIGHT}"/>
          ${eyes(DARK, 8)}${smile(DARK, 8)}${cheeks}
        </g>`;
      return { defs: '', body };
    }
    case 'duotone': {
      const body = `
        <g>
          <path d="${bodyC}" fill="${RED_LIGHT}"/>
          <path d="${bodyC}" fill="${RED_DEEP}" opacity="0.55" clip-path="url(#${uid}half)"/>
          <clipPath id="${uid}half"><rect x="200" y="96" width="140" height="270"/></clipPath>
          ${stem}
          <path d="${calyx}" fill="${GREEN}"/>
          <path d="${calyx}" fill="${GREEN_DEEP}" opacity="0.5" clip-path="url(#${uid}half)"/>
          ${eyes(RED_DEEP)}${smile(RED_DEEP, 7)}
        </g>`;
      return { defs: '', body };
    }
    case 'gradient': {
      defs.push(
        `<linearGradient id="${uid}g" x1="0" y1="0" x2="1" y2="1">
           <stop offset="0" stop-color="#FF7A4D"/>
           <stop offset="1" stop-color="#D62828"/>
         </linearGradient>
         <linearGradient id="${uid}gl" x1="0" y1="0" x2="0" y2="1">
           <stop offset="0" stop-color="${GREEN_LIGHT}"/>
           <stop offset="1" stop-color="${GREEN_DEEP}"/>
         </linearGradient>`
      );
      const body = `
        <g>
          <path d="${bodyC}" fill="url(#${uid}g)"/>
          ${stem}
          <path d="${calyx}" fill="url(#${uid}gl)"/>
          ${eyes(DARK)}${smile(DARK, 7)}${cheeks}
        </g>`;
      return { defs: defs.join(''), body };
    }
    case 'doodle': {
      defs.push(
        `<filter id="${uid}rough"><feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="2" seed="${Math.floor(
          rng() * 100
        )}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9"/></filter>`
      );
      filterAttr = ` filter="url(#${uid}rough)"`;
      const body = `
        <g${filterAttr}>
          <path d="${bodyC}" fill="#FFF3EF" stroke="${RED}" stroke-width="7"/>
          <path d="${calyx}" fill="#EEF7E7" stroke="${GREEN_DEEP}" stroke-width="6"/>
          <path d="M174 250 Q200 282 226 250" fill="none" stroke="${DARK}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="166" cy="224" r="7" fill="${DARK}"/>
          <circle cx="234" cy="224" r="7" fill="${DARK}"/>
          <circle cx="150" cy="255" r="9" fill="${PINK}"/>
          <circle cx="250" cy="255" r="9" fill="${PINK}"/>
        </g>`;
      return { defs: defs.join(''), body };
    }
    case '3d': {
      defs.push(
        `<radialGradient id="${uid}r" cx="0.38" cy="0.32" r="0.75">
           <stop offset="0" stop-color="#FF8A5B"/>
           <stop offset="0.55" stop-color="${RED}"/>
           <stop offset="1" stop-color="${RED_DEEP}"/>
         </radialGradient>
         <radialGradient id="${uid}rg" cx="0.4" cy="0.3" r="0.8">
           <stop offset="0" stop-color="${GREEN_LIGHT}"/>
           <stop offset="1" stop-color="${GREEN_DEEP}"/>
         </radialGradient>
         <filter id="${uid}sh" x="-30%" y="-30%" width="160%" height="160%">
           <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#00000030"/>
         </filter>`
      );
      const body = `
        <g filter="url(#${uid}sh)">
          <path d="${bodyC}" fill="url(#${uid}r)"/>
          ${stem}
          <path d="${calyx}" fill="url(#${uid}rg)"/>
          <ellipse cx="150" cy="188" rx="34" ry="22" fill="#ffffff" opacity="0.4"/>
          ${eyes(DARK)}${smile(DARK, 7)}
        </g>`;
      return { defs: defs.join(''), body };
    }
    case 'sticker': {
      defs.push(
        `<filter id="${uid}ds" x="-30%" y="-30%" width="160%" height="160%">
           <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#00000033"/>
         </filter>`
      );
      // paint-order stroke gives the white sticker border hugging the fill.
      const body = `
        <g filter="url(#${uid}ds)">
          <path d="${bodyC}" fill="${RED}" stroke="#ffffff" stroke-width="20" paint-order="stroke" stroke-linejoin="round"/>
          <path d="${calyx}" fill="${GREEN}" stroke="#ffffff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"/>
          ${eyes(DARK)}${smile(DARK, 7)}${cheeks}
        </g>`;
      return { defs: defs.join(''), body };
    }
    default: {
      const body = `<path d="${bodyC}" fill="${accent}"/>`;
      return { defs: '', body };
    }
  }
}

// ---------------------------------------------------------------------------
// Background: scattered / organic patterns per style
// ---------------------------------------------------------------------------

type BgMode = 'scatter' | 'blob' | 'geo' | 'line';

const BG_MODE: Record<string, BgMode> = {
  flat: 'scatter',
  minimal: 'scatter',
  line_art: 'line',
  hand_drawn: 'scatter',
  doodle: 'scatter',
  watercolor: 'blob',
  botanical: 'scatter',
  floral: 'scatter',
  vintage: 'scatter',
  scandinavian: 'geo',
  paper_cut: 'geo',
  isometric: 'geo',
  clay: 'geo',
  '3d': 'geo',
  cartoon: 'scatter',
  semi_realistic: 'blob',
  abstract: 'blob',
};

function miniTomato(x: number, y: number, s: number, rot: number, line: boolean): string {
  const t = `translate(${x} ${y}) rotate(${rot}) scale(${s})`;
  if (line) {
    return `<g transform="${t}" fill="none" stroke="${RED}" stroke-width="2.5">
      <circle cx="0" cy="4" r="12"/>
      <path d="${calyxPath(0, -8, 8, 3)}" stroke="${GREEN_DEEP}"/>
    </g>`;
  }
  return `<g transform="${t}">
    <circle cx="0" cy="4" r="12" fill="${RED}"/>
    <path d="${calyxPath(0, -6, 8, 3)}" fill="${GREEN}"/>
    <circle cx="-4" cy="6" r="1.7" fill="${DARK}"/>
    <circle cx="4" cy="6" r="1.7" fill="${DARK}"/>
    <path d="M-4 9 Q0 13 4 9" fill="none" stroke="${DARK}" stroke-width="1.4" stroke-linecap="round"/>
  </g>`;
}

function miniLeaf(x: number, y: number, s: number, rot: number, color: string, line: boolean): string {
  const t = `translate(${x} ${y}) rotate(${rot}) scale(${s})`;
  const shape = `<path d="M0 -13 C10 -8 10 8 0 13 C-10 8 -10 -8 0 -13 Z"`;
  const vein = `<path d="M0 -12 L0 12" stroke="${line ? color : '#ffffff'}" stroke-width="1.4" opacity="0.7"/>`;
  return `<g transform="${t}">${shape} ${
    line ? `fill="none" stroke="${color}" stroke-width="2.5"` : `fill="${color}"`
  }/>${vein}</g>`;
}

function miniFlower(x: number, y: number, s: number, rot: number, color: string): string {
  const petals: string[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5;
    petals.push(
      `<ellipse cx="${(Math.cos(a) * 9).toFixed(1)}" cy="${(Math.sin(a) * 9).toFixed(1)}" rx="6" ry="9" transform="rotate(${(
        (a * 180) / Math.PI
      ).toFixed(0)} ${(Math.cos(a) * 9).toFixed(1)} ${(Math.sin(a) * 9).toFixed(1)})" fill="${color}"/>`
    );
  }
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${petals.join('')}<circle r="5" fill="${'#F4B942'}"/></g>`;
}

function miniDot(x: number, y: number, s: number, color: string): string {
  return `<circle cx="${x}" cy="${y}" r="${(4 * s).toFixed(1)}" fill="${color}" opacity="0.8"/>`;
}

function backgroundPiece(styleId: string, rng: () => number, uid: string): Piece {
  const mode = BG_MODE[styleId] ?? 'scatter';
  const W = 1000;
  const H = 600;
  const shapes: string[] = [];
  const defs: string[] = [];

  const line = mode === 'line' || styleId === 'line_art';
  const density =
    styleId === 'minimal' ? 0.4 : styleId === 'scandinavian' ? 0.7 : 1;

  if (mode === 'blob') {
    defs.push(`<filter id="${uid}b"><feGaussianBlur stdDeviation="26"/></filter>`);
    const palette = ['#F6A98E', '#F3C0B4', '#A7C9A0', '#F1D28C', '#B9CFE6', '#E7B7CE'];
    for (let i = 0; i < 9; i++) {
      const x = rng() * W;
      const y = rng() * H;
      const r = 90 + rng() * 130;
      shapes.push(
        `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${rot(
          rng,
          palette
        )}" opacity="0.5" filter="url(#${uid}b)"/>`
      );
    }
    // a few crisp tomatoes float on top for brand identity
    for (let i = 0; i < 6; i++) {
      shapes.push(miniTomato(rng() * W, rng() * H, 1.4 + rng() * 1.2, (rng() - 0.5) * 40, false));
    }
    return { defs: defs.join(''), body: shapes.join('') };
  }

  if (mode === 'geo') {
    const palette = ['#EFA6B6', '#8FBF9F', '#F4B942', '#7FB2D9', '#F19A6C', RED_LIGHT, GREEN_LIGHT];
    const cols = 6;
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rng() > density) continue;
        const x = (c + 0.5) * (W / cols) + (rng() - 0.5) * 40;
        const y = (r + 0.5) * (H / rows) + (rng() - 0.5) * 40;
        const s = 22 + rng() * 18;
        const color = rot(rng, palette);
        const kind = rng();
        if (kind < 0.34) {
          // cube (isometric)
          shapes.push(
            `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">
               <path d="M0 ${-s} L${s} ${-s / 2} L0 0 L${-s} ${-s / 2} Z" fill="${color}"/>
               <path d="M0 0 L${s} ${-s / 2} L${s} ${s / 2} L0 ${s} Z" fill="${color}" opacity="0.7"/>
               <path d="M0 0 L${-s} ${-s / 2} L${-s} ${s / 2} L0 ${s} Z" fill="${color}" opacity="0.5"/>
             </g>`
          );
        } else if (kind < 0.67) {
          shapes.push(
            `<rect x="${(x - s).toFixed(0)}" y="${(y - s).toFixed(0)}" width="${(s * 2).toFixed(0)}" height="${(
              s * 2
            ).toFixed(0)}" rx="${(s * 0.5).toFixed(0)}" fill="${color}"/>`
          );
        } else {
          shapes.push(miniTomato(x, y, s / 16, (rng() - 0.5) * 30, false));
        }
      }
    }
    return { defs: '', body: shapes.join('') };
  }

  // scatter (default) + line
  const cols = 7;
  const rows = 5;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rng() > density) continue;
      const x = (c + 0.5) * (W / cols) + (rng() - 0.5) * 70;
      const y = (r + 0.5) * (H / rows) + (rng() - 0.5) * 60;
      const s = 1 + rng() * 1.1;
      const rotv = (rng() - 0.5) * 50;
      const pick = rng();
      if (pick < 0.4) shapes.push(miniTomato(x, y, s, rotv, line));
      else if (pick < 0.68) shapes.push(miniLeaf(x, y, s, rotv, line ? GREEN_DEEP : rot(rng, [GREEN, GREEN_LIGHT, '#8FBF9F']), line));
      else if (pick < 0.86) shapes.push(miniFlower(x, y, s, rotv, rot(rng, ['#EFA6B6', '#F4B942', '#F3B6C2'])));
      else shapes.push(miniDot(x, y, s, rot(rng, ACCENTS)));
    }
  }
  return { defs: '', body: shapes.join('') };
}

// ---------------------------------------------------------------------------
// Assemble the full SVG
// ---------------------------------------------------------------------------

export interface RenderOpts {
  /** Pixel width for the exported/preview SVG (height derives from aspect). */
  size?: number;
  /** Paint the paper/background rect. False keeps the PNG transparent. */
  withBackground?: boolean;
  /** Unique id prefix to avoid <defs> id collisions across SVGs on a page. */
  uid?: string;
}

export function renderSvg(asset: GeneratedAsset, opts: RenderOpts = {}): string {
  const isIcon = asset.type === 'icon';
  const vbW = isIcon ? 400 : 1000;
  const vbH = isIcon ? 400 : 600;
  const size = opts.size ?? (isIcon ? 3000 : 4000);
  const w = size;
  const h = Math.round((size * vbH) / vbW);
  const uid = opts.uid ?? `u${(hashStr(asset.styleId + asset.keyword) % 100000).toString(36)}_`;

  const rng = mulberry32(hashStr(`${asset.type}|${asset.styleId}|${asset.keyword}|${asset.seed}`));
  const piece = isIcon ? iconPiece(asset.styleId, rng, uid) : backgroundPiece(asset.styleId, rng, uid);

  const paper =
    opts.withBackground && !isIcon
      ? `<rect width="${vbW}" height="${vbH}" fill="${styleId2Paper(asset.styleId)}"/>`
      : opts.withBackground && isIcon
      ? `<rect width="${vbW}" height="${vbH}" fill="${PAPER}"/>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="${escapeAttr(
    `${asset.styleId} ${asset.type}: ${asset.keyword || 'tomato'}`
  )}"><defs>${piece.defs}</defs>${paper}${piece.body}</svg>`;
}

function styleId2Paper(styleId: string): string {
  switch (styleId) {
    case 'vintage':
      return '#EFE3CE';
    case 'scandinavian':
      return '#F3EDE4';
    case 'watercolor':
      return '#FBF7F4';
    case 'abstract':
      return '#F7F2EE';
    default:
      return PAPER;
  }
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Small representative SVG for a style card thumbnail. */
export function renderThumb(type: AssetType, styleId: string): string {
  const asset: GeneratedAsset = { type, styleId, keyword: 'thumb', hashtags: [], seed: 7, number: 0 };
  return renderSvg(asset, {
    size: type === 'icon' ? 96 : 150,
    withBackground: type === 'background',
    uid: `t${type}${styleId}_`,
  });
}
