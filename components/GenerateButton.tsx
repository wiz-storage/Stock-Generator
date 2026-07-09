import { TomatoFaceWhite, Sparkle } from './icons';

export function GenerateButton({
  onGenerate,
  loading,
  disabled,
}: {
  onGenerate: () => void;
  loading: boolean;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      className="generate"
      onClick={onGenerate}
      disabled={loading || disabled}
    >
      <TomatoFaceWhite className="generate__face" aria-hidden />
      {loading ? 'Generating…' : 'Generate'}
      <Sparkle className="generate__sparkle" aria-hidden />
    </button>
  );
}
