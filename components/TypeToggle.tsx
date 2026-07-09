import type { AssetType } from '@/lib/types';
import { IconGlyph, BackgroundGlyph } from './icons';

export function TypeToggle({
  value,
  onChange,
}: {
  value: AssetType;
  onChange: (t: AssetType) => void;
}) {
  return (
    <div className="toggle" role="tablist" aria-label="Asset type">
      <button
        type="button"
        role="tab"
        aria-selected={value === 'icon'}
        className={`toggle__btn ${value === 'icon' ? 'is-active' : ''}`}
        onClick={() => onChange('icon')}
      >
        <IconGlyph aria-hidden />
        ICON
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={value === 'background'}
        className={`toggle__btn ${value === 'background' ? 'is-active' : ''}`}
        onClick={() => onChange('background')}
      >
        <BackgroundGlyph aria-hidden />
        BACKGROUND
      </button>
    </div>
  );
}
