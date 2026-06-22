export default function PlaybackControls({
  canGoBackward,
  canGoForward,
  isPlaying,
  onNextStep,
  onPreviousStep,
  onReset,
  onTogglePlayback,
  progress,
  stepCount,
  stepIndex,
}: {
  canGoBackward: boolean;
  canGoForward: boolean;
  isPlaying: boolean;
  onNextStep: () => void;
  onPreviousStep: () => void;
  onReset: () => void;
  onTogglePlayback: () => void;
  progress: number;
  stepCount: number;
  stepIndex: number;
}) {
  return (
    <div className="flex min-w-[280px] flex-col gap-2">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <button
          className="h-9 rounded-lg border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={onPreviousStep}
          type="button"
          aria-label="Previous calculation step"
          disabled={!canGoBackward}
        >
          Previous
        </button>
        <button
          className="h-9 min-w-24 rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          onClick={onTogglePlayback}
          type="button"
          aria-label={isPlaying ? "Pause calculation playback" : "Play calculation playback"}
          aria-pressed={isPlaying}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button
          className="h-9 rounded-lg border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={onNextStep}
          type="button"
          aria-label="Next calculation step"
          disabled={!canGoForward}
        >
          Next
        </button>
        <button
          className="h-9 rounded-lg border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100"
          onClick={onReset}
          type="button"
          aria-label="Reset calculation playback"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Step {stepIndex + 1} / {stepCount}
        </span>
        <div className="h-2 overflow-hidden rounded-full bg-zinc-200" aria-hidden="true">
          <div
            className="h-full rounded-full bg-blue-700 transition-[width] duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
