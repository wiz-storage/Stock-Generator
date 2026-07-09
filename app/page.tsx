'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AssetType, DownloadFormat, GeneratedAsset } from '@/lib/types';
import { stylesFor } from '@/lib/styles';
import { newSeed } from '@/lib/generator';
import { downloadAsset } from '@/lib/download';

import { Header } from '@/components/Header';
import { TypeToggle } from '@/components/TypeToggle';
import { Preview } from '@/components/Preview';
import { StyleGrid } from '@/components/StyleGrid';
import { PromptPanel } from '@/components/PromptPanel';
import { GenerateButton } from '@/components/GenerateButton';
import { DownloadBar } from '@/components/DownloadBar';
import { ErrorModal, DownloadCompleteModal } from '@/components/Modal';

// Default download format resets sensibly whenever the type flips.
const DEFAULT_FORMAT: Record<AssetType, DownloadFormat> = {
  icon: 'png',
  background: 'png',
};

export default function Page() {
  const [type, setType] = useState<AssetType>('icon');
  const [styleId, setStyleId] = useState<string>('outline');
  const [keyword, setKeyword] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [referenceName, setReferenceName] = useState<string | null>(null);
  const [referenceUrl, setReferenceUrl] = useState<string | null>(null);

  const [format, setFormat] = useState<DownloadFormat>('png');
  const [asset, setAsset] = useState<GeneratedAsset | null>(null);
  const [counter, setCounter] = useState(1);

  const [generating, setGenerating] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorOpen, setErrorOpen] = useState(false);
  const [completed, setCompleted] = useState<string[] | null>(null);

  const styles = useMemo(() => stylesFor(type), [type]);

  // Switching type: reset the style to the first of that set and the format,
  // and clear the current preview so stale cross-type assets aren't shown.
  function handleType(next: AssetType) {
    if (next === type) return;
    setType(next);
    setStyleId(stylesFor(next)[0].id);
    setFormat(DEFAULT_FORMAT[next]);
    setAsset(null);
  }

  function showError(detail?: string) {
    setError(detail ?? null);
    setErrorOpen(true);
  }

  function parseHashtags(raw: string): string[] {
    return raw
      .split(/[\s,]+/)
      .map((t) => t.replace(/^#/, '').trim())
      .filter(Boolean);
  }

  // ------------------------------------------------------------- reference
  function handleReference(file: File) {
    try {
      if (!file.type.startsWith('image/')) throw new Error('Unsupported file type');
      if (referenceUrl) URL.revokeObjectURL(referenceUrl);
      setReferenceUrl(URL.createObjectURL(file));
      setReferenceName(file.name);
    } catch (e) {
      showError(e instanceof Error ? e.message : undefined);
    }
  }

  function clearReference() {
    if (referenceUrl) URL.revokeObjectURL(referenceUrl);
    setReferenceUrl(null);
    setReferenceName(null);
  }

  // -------------------------------------------------------------- generate
  async function handleGenerate() {
    setGenerating(true);
    try {
      // Simulate an async generation call. A real backend would be awaited here.
      await new Promise<void>((resolve, reject) =>
        setTimeout(() => (Math.random() < 0.001 ? reject(new Error('Generation timeout')) : resolve()), 650)
      );
      const next: GeneratedAsset = {
        type,
        styleId,
        keyword: keyword.trim() || 'tomato',
        hashtags: parseHashtags(hashtags),
        seed: newSeed(),
        number: counter,
      };
      setAsset(next); // preview updates immediately (requirement: Preview)
      setCounter((c) => c + 1);
    } catch (e) {
      showError(e instanceof Error ? e.message : undefined);
    } finally {
      setGenerating(false);
    }
  }

  // -------------------------------------------------------------- download
  async function handleDownload() {
    if (!asset) return;
    setDownloading(true);
    try {
      const files = await downloadAsset(asset, format);
      // Only after the download has been handed off successfully:
      setCompleted(files);
    } catch (e) {
      showError(e instanceof Error ? e.message : undefined);
    } finally {
      setDownloading(false);
    }
  }

  useEffect(() => {
    return () => {
      if (referenceUrl) URL.revokeObjectURL(referenceUrl);
    };
  }, [referenceUrl]);

  return (
    <main className="app">
      <div className="card">
        <Header />
        <TypeToggle value={type} onChange={handleType} />
        <Preview asset={asset} loading={generating} />
        <StyleGrid type={type} styles={styles} value={styleId} onChange={setStyleId} />
        <PromptPanel
          keyword={keyword}
          onKeyword={setKeyword}
          hashtags={hashtags}
          onHashtags={setHashtags}
          referenceName={referenceName}
          referenceUrl={referenceUrl}
          onReference={handleReference}
          onClearReference={clearReference}
        />
        <GenerateButton onGenerate={handleGenerate} loading={generating} disabled={false} />
        <DownloadBar
          type={type}
          format={format}
          onFormat={setFormat}
          onDownload={handleDownload}
          disabled={!asset}
          busy={downloading}
        />
      </div>

      {errorOpen && <ErrorModal detail={error ?? undefined} onClose={() => setErrorOpen(false)} />}
      {completed && <DownloadCompleteModal files={completed} onClose={() => setCompleted(null)} />}
    </main>
  );
}
