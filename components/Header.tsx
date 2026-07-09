import { TomatoLogo, TomatoFace, LibraryGlyph, Chevron } from './icons';

export function Header() {
  return (
    <header className="header">
      <div className="brand">
        <TomatoLogo className="brand__logo" aria-hidden />
        <div>
          <div className="brand__title">Tomato</div>
          <div className="brand__sub">stock generator</div>
        </div>
      </div>
      <div className="header__right">
        <button className="library" type="button" title="My Library (coming soon)">
          <TomatoFace aria-hidden />
          <span>My Library</span>
        </button>
        <div className="avatar" role="button" aria-label="Account">
          <span className="avatar__img" aria-hidden>
            👩🏻
          </span>
          <Chevron style={{ width: 14, height: 14, color: 'var(--ink-soft)' }} aria-hidden />
        </div>
      </div>
    </header>
  );
}
