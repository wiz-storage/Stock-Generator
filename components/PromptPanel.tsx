import { useRef } from 'react';
import { UploadGlyph } from './icons';

export function PromptPanel({
  keyword,
  onKeyword,
  hashtags,
  onHashtags,
  referenceName,
  referenceUrl,
  onReference,
  onClearReference,
}: {
  keyword: string;
  onKeyword: (v: string) => void;
  hashtags: string;
  onHashtags: (v: string) => void;
  referenceName: string | null;
  referenceUrl: string | null;
  onReference: (file: File) => void;
  onClearReference: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="prompt-block">
      <div className="prompt-block__label">
        Create an image from text prompt <span aria-hidden>🍅</span>
      </div>

      <textarea
        className="prompt-input"
        rows={2}
        placeholder="Describe what you'd like to generate..."
        value={keyword}
        onChange={(e) => onKeyword(e.target.value)}
        aria-label="Keyword prompt"
      />

      <input
        className="prompt-input hashtags"
        placeholder="#hashtags (optional) — e.g. #food #fresh"
        value={hashtags}
        onChange={(e) => onHashtags(e.target.value)}
        aria-label="Hashtags"
      />

      <div className="upload-row">
        <button type="button" className="upload-btn" onClick={() => fileRef.current?.click()}>
          <UploadGlyph aria-hidden />
          UPLOAD <span className="muted">(optional)</span>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onReference(f);
            e.target.value = '';
          }}
        />

        {referenceName && referenceUrl && (
          <span className="upload-preview">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={referenceUrl} alt="Reference" />
            {referenceName.length > 18 ? referenceName.slice(0, 15) + '…' : referenceName}
            <button type="button" onClick={onClearReference} aria-label="Remove reference">
              ×
            </button>
          </span>
        )}
      </div>
    </div>
  );
}
