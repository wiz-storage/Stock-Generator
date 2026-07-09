export type AssetType = 'icon' | 'background';

export interface StyleDef {
  /** Style ID used in filenames and generation (e.g. "outline"). */
  id: string;
  /** Human-readable label shown on the style card (e.g. "Outline"). */
  name: string;
  /** Short Korean/English description (from the spec tables). */
  desc: string;
}

export type IconFormat = 'png' | 'svg' | 'png+svg';
export type BackgroundFormat = 'png' | 'jpeg' | 'png+jpeg';
export type DownloadFormat = IconFormat | BackgroundFormat;

/** A single generation result held in memory and rendered into the preview. */
export interface GeneratedAsset {
  type: AssetType;
  styleId: string;
  keyword: string;
  hashtags: string[];
  /** Deterministic seed so the same asset re-renders identically at any size. */
  seed: number;
  /** Monotonic counter used as the NUMBER segment of the filename. */
  number: number;
}
