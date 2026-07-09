import { useEffect } from 'react';
import { TomatoFace } from './icons';

function Overlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

/** Generic error modal (requirement #4). */
export function ErrorModal({ detail, onClose }: { detail?: string; onClose: () => void }) {
  return (
    <Overlay onClose={onClose}>
      <div className="modal__icon" aria-hidden>
        <svg viewBox="0 0 62 62" fill="none">
          <circle cx="31" cy="31" r="29" fill="#FDEEE9" />
          <path d="M31 18v18" stroke="#ec4b2e" strokeWidth="5" strokeLinecap="round" />
          <circle cx="31" cy="44" r="3.2" fill="#ec4b2e" />
        </svg>
      </div>
      <h2 className="modal__title">Something went wrong</h2>
      <p className="modal__msg">
        Please try again.
        {detail ? (
          <>
            <br />
            <code>{detail}</code>
          </>
        ) : null}
      </p>
      <button type="button" className="modal__btn" onClick={onClose} autoFocus>
        OK
      </button>
    </Overlay>
  );
}

/** Download-complete confirmation (requirement #3). */
export function DownloadCompleteModal({
  files,
  onClose,
}: {
  files: string[];
  onClose: () => void;
}) {
  return (
    <Overlay onClose={onClose}>
      <div className="modal__icon" aria-hidden>
        <svg viewBox="0 0 62 62" fill="none">
          <circle cx="31" cy="31" r="29" fill="#E9F6E5" />
          <path
            d="M20 31.5l7 7L43 22"
            stroke="#4e9a3f"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="modal__title">Download Complete</h2>
      <p className="modal__msg">
        {files.length > 1 ? `${files.length} files saved:` : 'Your file has been saved:'}
        <br />
        {files.map((f) => (
          <code key={f} style={{ display: 'inline-block', margin: '4px 3px 0' }}>
            {f}
          </code>
        ))}
      </p>
      <button type="button" className="modal__btn" onClick={onClose} autoFocus>
        <TomatoFace style={{ width: 20, height: 20, verticalAlign: '-4px', marginRight: 6 }} aria-hidden />
        OK
      </button>
    </Overlay>
  );
}
