import type { Point } from "@/types/pathfinding";

export function formatPoint(point: Point) {
  return `(${point.x.toFixed(1)}, ${point.y.toFixed(1)})`;
}

export function formatDistance(value: number) {
  return `${value.toFixed(1)} px`;
}
