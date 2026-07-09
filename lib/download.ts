import type { GeneratedAsset, DownloadFormat } from './types';
import { renderSvg } from './generator';

/*
 * Export / download helpers.
 *
 * Requirement #1: PNG output MUST always be transparent -> we rasterise the SVG
 * WITHOUT the paper rect and never fill the canvas.
 * Requirement #2: SVG must preserve stroke info -> we download the source SVG
 * verbatim (outline/monoline styles are authored with real stroke attributes).
 * JPEG has no alpha channel, so it is rasterised over the paper colour.
 */

const EXPORT_SIZE_ICON = 3000; // px (spec: 3000–4000px)
const EXPORT_SIZE_BG = 4000;

function svgToBlob(svg: string): Blob {
  return new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
}

/** Rasterise an SVG string to a PNG/JPEG blob at the given pixel width. */
async function rasterize(
  svg: string,
  mime: 'image/png' | 'image/jpeg',
  width: number,
  bgColor?: string
): Promise<Blob> {
  const url = URL.createObjectURL(svgToBlob(svg));
  try {
    const img = await loadImage(url);
    const ratio = img.naturalHeight / img.naturalWidth || 1;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = Math.round(width * ratio);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');
    // PNG: leave the canvas transparent. JPEG: paint an opaque background.
    if (bgColor) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, mime, mime === 'image/jpeg' ? 0.92 : undefined)
    );
    if (!blob) throw new Error('Rasterization failed');
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load generated image'));
    img.src = url;
  });
}

// ---------------------------------------------------------------------------
// Filename rule: TYPE_STYLE_KEYWORD_SUBJECT_NUMBER
// ---------------------------------------------------------------------------

function sanitize(part: string, fallback: string): string {
  const cleaned = part
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/gi, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || fallback;
}

export function buildFilename(asset: GeneratedAsset, ext: string): string {
  const type = asset.type.toUpperCase();
  const style = sanitize(asset.styleId, 'style');
  const keyword = sanitize(asset.keyword, 'untitled');
  // SUBJECT comes from the first hashtag when present, else the keyword.
  const subject = sanitize(asset.hashtags[0] ?? asset.keyword, 'general');
  const number = String(asset.number).padStart(3, '0');
  return `${type}_${style}_${keyword}_${subject}_${number}.${ext}`;
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Revoke after the browser has had a tick to start the download.
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** Produce the blobs for a chosen format (may be one or two files). */
async function buildOutputs(
  asset: GeneratedAsset,
  format: DownloadFormat
): Promise<{ blob: Blob; ext: string }[]> {
  const size = asset.type === 'icon' ? EXPORT_SIZE_ICON : EXPORT_SIZE_BG;
  const paper = paperFor(asset);

  // Transparent SVG source (no paper rect) — used for SVG + PNG.
  const svgTransparent = renderSvg(asset, { size, withBackground: false });
  // Opaque SVG source (with paper rect) — used only for JPEG.
  const svgOpaque = renderSvg(asset, { size, withBackground: true });

  const wantPng = format.includes('png');
  const wantSvg = format.includes('svg');
  const wantJpeg = format.includes('jpeg');

  const outputs: { blob: Blob; ext: string }[] = [];
  if (wantSvg) outputs.push({ blob: svgToBlob(svgTransparent), ext: 'svg' });
  if (wantPng) outputs.push({ blob: await rasterize(svgTransparent, 'image/png', size), ext: 'png' });
  if (wantJpeg) outputs.push({ blob: await rasterize(svgOpaque, 'image/jpeg', size, paper), ext: 'jpg' });
  return outputs;
}

function paperFor(asset: GeneratedAsset): string {
  // Mirror generator paper colour so JPEG matches the preview.
  switch (asset.styleId) {
    case 'vintage':
      return '#EFE3CE';
    case 'scandinavian':
      return '#F3EDE4';
    default:
      return '#FBF3EC';
  }
}

/**
 * Download the asset in the chosen format, then resolve once every file has
 * been handed to the browser. The caller shows the "Download Complete" modal
 * on resolve and the Error modal on reject (requirements #3 and #4).
 */
export async function downloadAsset(asset: GeneratedAsset, format: DownloadFormat): Promise<string[]> {
  const outputs = await buildOutputs(asset, format);
  const names: string[] = [];
  for (const out of outputs) {
    const name = buildFilename(asset, out.ext);
    triggerDownload(out.blob, name);
    names.push(name);
  }
  return names;
}
