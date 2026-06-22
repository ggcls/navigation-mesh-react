import type { PathfindingScenarioData } from "@/types/pathfinding";

export default function ScenarioSelector({
  scenarios,
  onScenarioChange,
  selectedScenarioId,
}: {
  scenarios: PathfindingScenarioData[];
  onScenarioChange: (scenarioId: string) => void;
  selectedScenarioId: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-zinc-600">Scenario</span>
      <div
        className="grid grid-cols-2 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 xl:grid-cols-4"
        role="group"
        aria-label="Scenario"
      >
        {scenarios.map((scenario) => (
          <button
            className={`px-3 py-2 text-left text-sm font-medium transition-colors ${
              selectedScenarioId === scenario.id
                ? "bg-zinc-950 text-white"
                : "text-zinc-700 hover:bg-zinc-100"
            }`}
            key={scenario.id}
            onClick={() => onScenarioChange(scenario.id)}
            type="button"
            aria-pressed={selectedScenarioId === scenario.id}
          >
            <span className="block leading-5">{scenario.difficulty}</span>
            <span className="block text-xs font-normal opacity-80">{scenario.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
