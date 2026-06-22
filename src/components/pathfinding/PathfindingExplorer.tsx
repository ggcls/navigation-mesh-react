"use client";

import { useCallback, useState } from "react";
import type { PathfindingScenarioData } from "@/types/pathfinding";
import { usePathfindingPlayback } from "@/hooks/usePathfindingPlayback";
import NavigationMeshCanvas from "@/components/pathfinding/NavigationMeshCanvas";
import PathfindingControls from "@/components/pathfinding/PathfindingControls";
import PathfindingMetricsPanel from "@/components/pathfinding/PathfindingMetricsPanel";

export default function PathfindingExplorer({
  scenarios,
}: {
  scenarios: PathfindingScenarioData[];
}) {
  const [selectedScenarioId, setSelectedScenarioId] = useState(scenarios[0]?.id ?? "");
  const data =
    scenarios.find((scenario) => scenario.id === selectedScenarioId) ?? scenarios[0];
  const playback = usePathfindingPlayback(data?.steps.length ?? 0);
  const currentStep = data?.steps[playback.stepIndex] ?? data?.steps[0];
  const { resetPlayback } = playback;

  const handleScenarioChange = useCallback(
    (scenarioId: string) => {
      setSelectedScenarioId(scenarioId);
      resetPlayback();
    },
    [resetPlayback],
  );

  if (!data || !currentStep) {
    return null;
  }

  return (
    <section className="grid min-h-0 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0 rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
        <PathfindingControls
          canGoBackward={playback.canGoBackward}
          canGoForward={playback.canGoForward}
          scenarios={scenarios}
          displayMode={playback.displayMode}
          isPlaying={playback.isPlaying}
          onDisplayModeChange={playback.setDisplayMode}
          onNextStep={playback.nextStep}
          onPreviousStep={playback.previousStep}
          onReset={playback.resetPlayback}
          onScenarioChange={handleScenarioChange}
          onTogglePlayback={playback.togglePlayback}
          progress={playback.progress}
          selectedScenarioId={data.id}
          stepIndex={playback.stepIndex}
          steps={data.steps}
        />

        <div className="mt-3 aspect-[760/460] min-h-[300px] overflow-hidden rounded-lg border border-zinc-200 bg-[#f8fafc]">
          <NavigationMeshCanvas data={data} displayMode={playback.displayMode} step={currentStep} />
        </div>
      </div>

      <PathfindingMetricsPanel data={data} step={currentStep} />
    </section>
  );
}
