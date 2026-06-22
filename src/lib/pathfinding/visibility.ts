import type { Obstacle, Point } from "@/types/pathfinding";
import {
  GEOMETRY_EPSILON,
  isPointInsidePolygon,
  orientation,
  samePoint,
  segmentsIntersect,
} from "@/lib/geometry";

export function isSegmentVisible(from: Point, to: Point, obstacles: Obstacle[]) {
  const midpoint = {
    x: (from.x + to.x) / 2,
    y: (from.y + to.y) / 2,
  };

  for (const obstacle of obstacles) {
    if (isPointInsidePolygon(midpoint, obstacle.points)) {
      return false;
    }

    for (let index = 0; index < obstacle.points.length; index += 1) {
      const edgeFrom = obstacle.points[index];
      const edgeTo = obstacle.points[(index + 1) % obstacle.points.length];

      if (!edgeFrom || !edgeTo || !segmentsIntersect(from, to, edgeFrom, edgeTo)) {
        continue;
      }

      const touchesSegmentEndpoint =
        samePoint(edgeFrom, from) ||
        samePoint(edgeFrom, to) ||
        samePoint(edgeTo, from) ||
        samePoint(edgeTo, to);
      const collinearWithObstacleEdge =
        Math.abs(orientation(from, to, edgeFrom)) < GEOMETRY_EPSILON &&
        Math.abs(orientation(from, to, edgeTo)) < GEOMETRY_EPSILON;

      if (!touchesSegmentEndpoint && !collinearWithObstacleEdge) {
        return false;
      }
    }
  }

  return true;
}
