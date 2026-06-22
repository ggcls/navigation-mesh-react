import type { MeshCell, Obstacle } from "@/types/pathfinding";

export function createRectangularNavigationMesh({
  xBreakpoints,
  yBreakpoints,
  obstacles,
}: {
  xBreakpoints: number[];
  yBreakpoints: number[];
  obstacles: Obstacle[];
}) {
  const cells: MeshCell[] = [];

  for (let yIndex = 0; yIndex < yBreakpoints.length - 1; yIndex += 1) {
    for (let xIndex = 0; xIndex < xBreakpoints.length - 1; xIndex += 1) {
      const x1 = xBreakpoints[xIndex];
      const x2 = xBreakpoints[xIndex + 1];
      const y1 = yBreakpoints[yIndex];
      const y2 = yBreakpoints[yIndex + 1];

      if (x1 === undefined || x2 === undefined || y1 === undefined || y2 === undefined) {
        continue;
      }

      if (isObstacleRectangle(x1, x2, y1, y2, obstacles)) {
        continue;
      }

      cells.push({
        id: `cell-${xIndex}-${yIndex}`,
        points: [
          { x: x1, y: y1 },
          { x: x2, y: y1 },
          { x: x2, y: y2 },
          { x: x1, y: y2 },
        ],
      });
    }
  }

  return cells;
}

function isObstacleRectangle(
  x1: number,
  x2: number,
  y1: number,
  y2: number,
  obstacles: Obstacle[],
) {
  return obstacles.some((obstacle) => {
    const xs = obstacle.points.map((vertex) => vertex.x);
    const ys = obstacle.points.map((vertex) => vertex.y);

    return (
      x1 === Math.min(...xs) &&
      x2 === Math.max(...xs) &&
      y1 === Math.min(...ys) &&
      y2 === Math.max(...ys)
    );
  });
}
