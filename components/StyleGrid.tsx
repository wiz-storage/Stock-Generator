import { useMemo } from 'react';
import type { AssetType, StyleDef } from '@/lib/types';
import { renderThumb } from '@/lib/generator';
import { Check } from './icons';

function StyleThumb({ type, styleId }: { type: AssetType; styleId: string }) {
  const svg = useMemo(() => renderThumb(type, styleId), [type, styleId]);
  return <span className="style-card__thumb" dangerouslySetInnerHTML={{ __html: svg }} />;
}

export function StyleGrid({
  type,
  styles,
  value,
  onChange,
}: {
  type: AssetType;
  styles: StyleDef[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <>
      <div className="section-label">
        STYLE <span aria-hidden>🎉</span>
      </div>
      <div className="style-grid">
        {styles.map((s) => {
          const active = s.id === value;
          return (
            <button
              key={s.id}
              type="button"
              className={`style-card ${active ? 'is-active' : ''}`}
              aria-pressed={active}
              title={s.desc}
              onClick={() => onChange(s.id)}
            >
              {active && (
                <span className="style-card__check" aria-hidden>
                  <Check />
                </span>
              )}
              <StyleThumb type={type} styleId={s.id} />
              <span className="style-card__name">{s.name}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
