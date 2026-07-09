import { useMemo, useState } from 'react';
import type { GeneratedAsset } from '@/lib/types';
import { renderSvg } from '@/lib/generator';
import { Expand } from './icons';

export function Preview({
  asset,
  loading,
}: {
  asset: GeneratedAsset | null;
  loading: boolean;
}) {
  const [zoom, setZoom] = useState(false);

  // Preview shows the paper background for a background asset (so it reads as a
  // real scene) and a transparent checkerboard for an icon.
  const svg = useMemo(() => {
    if (!asset) return null;
    return renderSvg(asset, {
      size: asset.type === 'icon' ? 700 : 1000,
      withBackground: asset.type === 'background',
      uid: `pv_${asset.number}_`,
    });
  }, [asset]);

  const dataUrl = useMemo(
    () => (svg ? `data:image/svg+xml;utf8,${encodeURIComponent(svg)}` : null),
    [svg]
  );

  const filled = asset?.type === 'background';

  return (
    <>
      <div className={`preview ${filled ? 'preview--filled' : ''}`} aria-live="polite">
        {loading ? (
          <div className="preview__spinner" role="status" aria-label="Generating" />
        ) : dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="preview__img" src={dataUrl} alt="Latest generated preview" />
        ) : (
          <div className="preview__empty">
            <span aria-hidden>🍅</span>
            Pick a style, type a keyword,
            <br />
            then press Generate.
          </div>
        )}

        {dataUrl && !loading && (
          <button
            type="button"
            className="preview__expand"
            onClick={() => setZoom(true)}
            aria-label="Expand preview"
          >
            <Expand />
          </button>
        )}
      </div>

      {zoom && dataUrl && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl} alt="Expanded preview" />
        </div>
      )}
    </>
  );
}
