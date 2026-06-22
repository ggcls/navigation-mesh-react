import type {
  GraphPoint,
  Obstacle,
  Point,
  ShortestPathResult,
  VisibilityEdge,
} from "@/types/pathfinding";
import { distance, pointKey } from "@/lib/geometry";
import { isSegmentVisible } from "@/lib/pathfinding/visibility";

export function createVisibilityGraphPoints({
  start,
  target,
  obstacles,
}: {
  start: Point;
  target: Point;
  obstacles: Obstacle[];
}) {
  const vertices = obstacles.flatMap((obstacle) =>
    obstacle.points.map((vertex, index) => ({
      id: `${obstacle.id}-${index}`,
      label: obstacle.label,
      kind: "corner" as const,
      point: vertex,
    })),
  );

  return [
    { id: "start", label: "S", kind: "start" as const, point: start },
    { id: "target", label: "T", kind: "target" as const, point: target },
    ...vertices,
  ];
}

export function createVisibilityEdges(graphPoints: GraphPoint[], obstacles: Obstacle[]) {
  const edges: VisibilityEdge[] = [];

  for (let fromIndex = 0; fromIndex < graphPoints.length; fromIndex += 1) {
    for (let toIndex = fromIndex + 1; toIndex < graphPoints.length; toIndex += 1) {
      const from = graphPoints[fromIndex];
      const to = graphPoints[toIndex];

      if (!from || !to || !isSegmentVisible(from.point, to.point, obstacles)) {
        continue;
      }

      edges.push({
        id: `${from.id}-${to.id}`,
        from: from.point,
        to: to.point,
        length: distance(from.point, to.point),
      });
    }
  }

  return edges;
}

export function findShortestPath(
  graphPoints: GraphPoint[],
  edges: VisibilityEdge[],
): ShortestPathResult {
  const adjacency = graphPoints.map(() => [] as { to: number; weight: number }[]);
  const pointIndexes = new Map(
    graphPoints.map((graphPoint, index) => [pointKey(graphPoint.point), index]),
  );

  for (const edge of edges) {
    const fromIndex = pointIndexes.get(pointKey(edge.from));
    const toIndex = pointIndexes.get(pointKey(edge.to));

    if (fromIndex === undefined || toIndex === undefined) {
      continue;
    }

    adjacency[fromIndex]?.push({ to: toIndex, weight: edge.length });
    adjacency[toIndex]?.push({ to: fromIndex, weight: edge.length });
  }

  const startIndex = 0;
  const targetIndex = 1;
  const distances = graphPoints.map(() => Number.POSITIVE_INFINITY);
  const previous = graphPoints.map(() => -1);
  const visited = graphPoints.map(() => false);
  distances[startIndex] = 0;

  for (let step = 0; step < graphPoints.length; step += 1) {
    let current = -1;

    for (let index = 0; index < graphPoints.length; index += 1) {
      if (!visited[index] && (current === -1 || distances[index] < distances[current])) {
        current = index;
      }
    }

    if (current === -1 || current === targetIndex) {
      break;
    }

    visited[current] = true;

    for (const edge of adjacency[current] ?? []) {
      const candidateDistance = distances[current] + edge.weight;

      if (candidateDistance < distances[edge.to]) {
        distances[edge.to] = candidateDistance;
        previous[edge.to] = current;
      }
    }
  }

  const pathIndexes: number[] = [];
  let current = targetIndex;

  while (current !== -1) {
    pathIndexes.push(current);
    current = previous[current] ?? -1;
  }

  pathIndexes.reverse();

  return {
    distance: distances[targetIndex],
    path: pathIndexes.map((index) => graphPoints[index]?.point ?? graphPoints[startIndex].point),
  };
}
