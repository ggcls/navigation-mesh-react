import type { Point } from "@/types/pathfinding";

export const GEOMETRY_EPSILON = 1e-9;

export function distance(from: Point, to: Point) {
  return Math.hypot(from.x - to.x, from.y - to.y);
}

export function pathLength(path: Point[]) {
  let total = 0;

  for (let index = 1; index < path.length; index += 1) {
    const previous = path[index - 1];
    const current = path[index];

    if (previous && current) {
      total += distance(previous, current);
    }
  }

  return total;
}

export function samePoint(a: Point, b: Point) {
  return Math.abs(a.x - b.x) < GEOMETRY_EPSILON && Math.abs(a.y - b.y) < GEOMETRY_EPSILON;
}

export function pointKey(point: Point) {
  return `${point.x}:${point.y}`;
}

export function orientation(a: Point, b: Point, c: Point) {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

export function isPointOnSegment(a: Point, b: Point, pointToTest: Point) {
  return (
    pointToTest.x >= Math.min(a.x, b.x) - GEOMETRY_EPSILON &&
    pointToTest.x <= Math.max(a.x, b.x) + GEOMETRY_EPSILON &&
    pointToTest.y >= Math.min(a.y, b.y) - GEOMETRY_EPSILON &&
    pointToTest.y <= Math.max(a.y, b.y) + GEOMETRY_EPSILON &&
    Math.abs(orientation(a, b, pointToTest)) < GEOMETRY_EPSILON
  );
}

export function segmentsIntersect(a: Point, b: Point, c: Point, d: Point) {
  const orientationA = orientation(a, b, c);
  const orientationB = orientation(a, b, d);
  const orientationC = orientation(c, d, a);
  const orientationD = orientation(c, d, b);

  if (Math.abs(orientationA) < GEOMETRY_EPSILON && isPointOnSegment(a, b, c)) {
    return true;
  }

  if (Math.abs(orientationB) < GEOMETRY_EPSILON && isPointOnSegment(a, b, d)) {
    return true;
  }

  if (Math.abs(orientationC) < GEOMETRY_EPSILON && isPointOnSegment(c, d, a)) {
    return true;
  }

  if (Math.abs(orientationD) < GEOMETRY_EPSILON && isPointOnSegment(c, d, b)) {
    return true;
  }

  return orientationA * orientationB < 0 && orientationC * orientationD < 0;
}

export function isPointInsidePolygon(pointToTest: Point, polygon: Point[]) {
  for (let index = 0; index < polygon.length; index += 1) {
    const edgeFrom = polygon[index];
    const edgeTo = polygon[(index + 1) % polygon.length];

    if (edgeFrom && edgeTo && isPointOnSegment(edgeFrom, edgeTo, pointToTest)) {
      return false;
    }
  }

  let isInside = false;

  for (
    let index = 0, previous = polygon.length - 1;
    index < polygon.length;
    previous = index, index += 1
  ) {
    const currentPoint = polygon[index];
    const previousPoint = polygon[previous];

    if (!currentPoint || !previousPoint) {
      continue;
    }

    const crossesRay =
      currentPoint.y > pointToTest.y !== previousPoint.y > pointToTest.y &&
      pointToTest.x <
        ((previousPoint.x - currentPoint.x) * (pointToTest.y - currentPoint.y)) /
          (previousPoint.y - currentPoint.y) +
          currentPoint.x;

    if (crossesRay) {
      isInside = !isInside;
    }
  }

  return isInside;
}

export function reflectPointOverLine(pointToReflect: Point, lineFrom: Point, lineTo: Point): Point {
  const dx = lineTo.x - lineFrom.x;
  const dy = lineTo.y - lineFrom.y;
  const lengthSquared = dx * dx + dy * dy;

  if (lengthSquared < GEOMETRY_EPSILON) {
    return pointToReflect;
  }

  const projection =
    ((pointToReflect.x - lineFrom.x) * dx + (pointToReflect.y - lineFrom.y) * dy) /
    lengthSquared;
  const foot = {
    x: lineFrom.x + projection * dx,
    y: lineFrom.y + projection * dy,
  };

  return {
    x: 2 * foot.x - pointToReflect.x,
    y: 2 * foot.y - pointToReflect.y,
  };
}

export function centroid(points: Point[]) {
  const total = points.reduce(
    (sum, point) => ({ x: sum.x + point.x, y: sum.y + point.y }),
    { x: 0, y: 0 },
  );

  return {
    x: total.x / points.length,
    y: total.y / points.length,
  };
}
