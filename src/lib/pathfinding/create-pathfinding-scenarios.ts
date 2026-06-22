import { PATHFINDING_SCENARIOS } from "@/data/pathfinding-scenarios";
import type { PathfindingScenarioData, PathfindingScenarioDefinition } from "@/types/pathfinding";
import { distance, pathLength } from "@/lib/geometry";
import { createRectangularNavigationMesh } from "@/lib/pathfinding/navigation-mesh";
import { createPolyanyaSteps } from "@/lib/pathfinding/polyanya-steps";
import { isSegmentVisible } from "@/lib/pathfinding/visibility";
import {
  createVisibilityEdges,
  createVisibilityGraphPoints,
  findShortestPath,
} from "@/lib/pathfinding/visibility-graph";

export function createPathfindingScenarios() {
  return PATHFINDING_SCENARIOS.map((scenario) => createPathfindingScenario(scenario));
}

export function createPathfindingScenario(
  scenario?: PathfindingScenarioDefinition,
): PathfindingScenarioData {
  const selectedScenario = scenario ?? PATHFINDING_SCENARIOS[0];

  if (!selectedScenario) {
    throw new Error("At least one pathfinding scenario is required.");
  }

  const meshCells = createRectangularNavigationMesh({
    xBreakpoints: selectedScenario.navigationMesh.xBreakpoints,
    yBreakpoints: selectedScenario.navigationMesh.yBreakpoints,
    obstacles: selectedScenario.obstacles,
  });
  const graphPoints = createVisibilityGraphPoints({
    start: selectedScenario.start,
    target: selectedScenario.target,
    obstacles: selectedScenario.obstacles,
  });
  const visibilityEdges = createVisibilityEdges(graphPoints, selectedScenario.obstacles);
  const shortestPath = findShortestPath(graphPoints, visibilityEdges);

  return {
    id: selectedScenario.id,
    label: selectedScenario.label,
    difficulty: selectedScenario.difficulty,
    description: selectedScenario.description,
    viewBox: selectedScenario.viewBox,
    stageSize: selectedScenario.stageSize,
    bounds: selectedScenario.bounds,
    start: selectedScenario.start,
    target: selectedScenario.target,
    meshCells,
    obstacles: selectedScenario.obstacles,
    visibilityEdges,
    optimalPath: shortestPath.path,
    optimalDistance: shortestPath.distance,
    channelPath: selectedScenario.channelPath,
    channelDistance: pathLength(selectedScenario.channelPath),
    directDistance: distance(selectedScenario.start, selectedScenario.target),
    directVisible: isSegmentVisible(
      selectedScenario.start,
      selectedScenario.target,
      selectedScenario.obstacles,
    ),
    steps: createPolyanyaSteps({
      bounds: selectedScenario.bounds,
      obstacles: selectedScenario.obstacles,
      optimalPath: shortestPath.path,
      start: selectedScenario.start,
      target: selectedScenario.target,
    }),
  };
}
