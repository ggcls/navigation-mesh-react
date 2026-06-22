import { DISPLAY_MODE_OPTIONS } from "@/data/display-modes";
import type { DisplayMode, IntervalStep, PathfindingScenarioData } from "@/types/pathfinding";
import PlaybackControls from "@/components/pathfinding/PlaybackControls";
import ScenarioSelector from "@/components/pathfinding/ScenarioSelector";

export default function PathfindingControls({
  canGoBackward,
  canGoForward,
  scenarios,
  displayMode,
  isPlaying,
  onDisplayModeChange,
  onNextStep,
  onPreviousStep,
  onReset,
  onScenarioChange,
  onTogglePlayback,
  progress,
  selectedScenarioId,
  stepIndex,
  steps,
}: {
  canGoBackward: boolean;
  canGoForward: boolean;
  scenarios: PathfindingScenarioData[];
  displayMode: DisplayMode;
  isPlaying: boolean;
  onDisplayModeChange: (mode: DisplayMode) => void;
  onNextStep: () => void;
  onPreviousStep: () => void;
  onReset: () => void;
  onScenarioChange: (scenarioId: string) => void;
  onTogglePlayback: () => void;
  progress: number;
  selectedScenarioId: string;
  stepIndex: number;
  steps: IntervalStep[];
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 pb-3">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <ScenarioSelector
          scenarios={scenarios}
          onScenarioChange={onScenarioChange}
          selectedScenarioId={selectedScenarioId}
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-zinc-600">Mode</span>
          <div
            className="grid grid-cols-3 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50"
            role="group"
            aria-label="Display mode"
          >
            {DISPLAY_MODE_OPTIONS.map((option) => (
              <button
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  displayMode === option.id
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                }`}
                key={option.id}
                onClick={() => onDisplayModeChange(option.id)}
                type="button"
                aria-pressed={displayMode === option.id}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <PlaybackControls
        canGoBackward={canGoBackward}
        canGoForward={canGoForward}
        isPlaying={isPlaying}
        onNextStep={onNextStep}
        onPreviousStep={onPreviousStep}
        onReset={onReset}
        onTogglePlayback={onTogglePlayback}
        progress={progress}
        stepCount={steps.length}
        stepIndex={stepIndex}
      />
    </div>
  );
}
