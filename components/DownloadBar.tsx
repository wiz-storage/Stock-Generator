import { useEffect, useRef, useState } from 'react';
import type { AssetType, DownloadFormat } from '@/lib/types';
import { FORMAT_OPTIONS } from '@/lib/styles';
import { TomatoFace, Chevron } from './icons';

export function DownloadBar({
  type,
  format,
  onFormat,
  onDownload,
  disabled,
  busy,
}: {
  type: AssetType;
  format: DownloadFormat;
  onFormat: (f: DownloadFormat) => void;
  onDownload: () => void;
  disabled: boolean;
  busy: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const options = FORMAT_OPTIONS[type];
  const current = options.find((o) => o.value === format) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  return (
    <div className="download">
      <button type="button" className="download__main" onClick={onDownload} disabled={disabled || busy}>
        <TomatoFace className="download__face" aria-hidden />
        {busy ? 'Downloading…' : 'Download'}
      </button>

      <div className="download__divider" />

      <div className="download__format" ref={wrapRef}>
        <button
          type="button"
          className={`download__format-btn ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          {current.label}
          <Chevron aria-hidden />
        </button>

        {open && (
          <div className="download__menu" role="listbox">
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={o.value === format}
                className={o.value === format ? 'is-active' : ''}
                onClick={() => {
                  onFormat(o.value);
                  setOpen(false);
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
