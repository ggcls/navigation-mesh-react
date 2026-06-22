import type { IntervalStep, Obstacle, Point, Rect } from "@/types/pathfinding";
import { distance, pathLength } from "@/lib/geometry";
import { isSegmentVisible } from "@/lib/pathfinding/visibility";

export function createPolyanyaSteps({
  bounds,
  obstacles,
  optimalPath,
  start,
  target,
}: {
  bounds: Rect;
  obstacles: Obstacle[];
  optimalPath: Point[];
  start: Point;
  target: Point;
}) {
  const corners = optimalPath.slice(1, -1);

  if (corners.length === 0) {
    return createDirectSteps({ bounds, optimalPath, start, target });
  }

  const steps: IntervalStep[] = [
    createStep({
      id: "seed-open-set",
      title: "Seed the open set",
      kind: "Initial",
      description: "Create the first interval node from the start cell boundary.",
      root: start,
      interval: intervalBetween(start, corners[0] ?? target, bounds, 0),
      pathPrefix: [start],
      rootCost: 0,
      target,
      overlays: [
        {
          id: "seed-candidate",
          ...segmentFromInterval(intervalBetween(start, corners[0] ?? target, bounds, 0)),
          tone: "candidate",
          label: "N0",
        },
      ],
      trace: {
        action: "Push N0 = (I0, S) into the priority queue.",
        openSet: ["N0: root S"],
        generated: ["N0"],
        result: "The search has one interval node to expand.",
      },
    }),
  ];

  corners.forEach((corner, cornerIndex) => {
    const root = optimalPath[cornerIndex] ?? start;
    const rootName = cornerIndex === 0 ? "S" : `c${cornerIndex}`;
    const cornerName = `c${cornerIndex + 1}`;
    const rootCost = pathLength(optimalPath.slice(0, cornerIndex + 1));
    const prefix = optimalPath.slice(0, cornerIndex + 1);
    const projectionInterval = intervalBetween(root, corner, bounds, cornerIndex + 1);
    const nextDestination = optimalPath[cornerIndex + 2] ?? target;
    const nextInterval = intervalBetween(corner, nextDestination, bounds, cornerIndex + 2);
    const blockedTarget = isSegmentVisible(root, target, obstacles) ? nextDestination : target;

    steps.push(
      createStep({
        id: `project-${cornerIndex + 1}`,
        title: `Project toward ${cornerName}`,
        kind: "Observable",
        description:
          "Cast the current visibility cone and clip it against the next candidate portal.",
        root,
        interval: projectionInterval,
        pathPrefix: prefix,
        rootCost,
        target,
        overlays: [
          {
            id: `left-probe-${cornerIndex + 1}`,
            from: root,
            to: projectionInterval.from,
            tone: "probe",
            label: "left limit",
          },
          {
            id: `right-probe-${cornerIndex + 1}`,
            from: root,
            to: projectionInterval.to,
            tone: "probe",
            label: "right limit",
          },
          {
            id: `candidate-${cornerIndex + 1}`,
            ...segmentFromInterval(projectionInterval),
            tone: "candidate",
            label: `candidate ${cornerName}`,
          },
        ],
        trace: {
          action: `Pop the cheapest interval rooted at ${rootName} and project its visibility cone.`,
          openSet: [],
          generated: [`candidate around ${cornerName}`],
          result: "The projection is evaluated before deciding whether the root can stay fixed.",
        },
      }),
      createStep({
        id: `clip-${cornerIndex + 1}`,
        title: `Clip blocked branch at ${cornerName}`,
        kind: "Non-observable",
        description:
          "A blocked projection means the locally optimal path must bend around a taut corner.",
        root,
        interval: projectionInterval,
        pathPrefix: prefix,
        rootCost,
        target,
        overlays: [
          {
            id: `blocked-${cornerIndex + 1}`,
            from: root,
            to: blockedTarget,
            tone: "blocked",
            label: "blocked",
          },
          {
            id: `taut-probe-${cornerIndex + 1}`,
            from: root,
            to: corner,
            tone: "probe",
            label: "taut corner",
          },
        ],
        trace: {
          action: `Clip the cone and discover that ${cornerName} is the taut root candidate.`,
          openSet: [],
          generated: [`candidate via ${cornerName}`],
          result: `The successor must be re-rooted at ${cornerName}.`,
        },
      }),
      createStep({
        id: `promote-${cornerIndex + 1}`,
        title: `Promote ${cornerName} as root`,
        kind: "Non-observable",
        description:
          "The new interval node stores the exact prefix cost to the promoted corner root.",
        root: corner,
        interval: nextInterval,
        pathPrefix: optimalPath.slice(0, cornerIndex + 2),
        rootCost: pathLength(optimalPath.slice(0, cornerIndex + 2)),
        target,
        overlays: [
          {
            id: `accepted-prefix-${cornerIndex + 1}`,
            from: root,
            to: corner,
            tone: "accepted",
            label: "prefix",
          },
          {
            id: `queued-${cornerIndex + 1}`,
            ...segmentFromInterval(nextInterval),
            tone: "candidate",
            label: `enqueue ${cornerName}`,
          },
        ],
        trace: {
          action: `Score the successor with g(${cornerName}) + h(${cornerName}, I, T).`,
          openSet: [`node rooted at ${cornerName}`],
          generated: [`root ${cornerName}`],
          result: `${cornerName} becomes the root for the next expansion.`,
        },
      }),
    );
  });

  const lastCorner = corners[corners.length - 1] ?? start;
  const lastCornerName = `c${corners.length}`;
  const lastCost = pathLength(optimalPath.slice(0, -1));

  steps.push(
    createStep({
      id: "project-goal",
      title: "Project to the target cell",
      kind: "Observable",
      description: "The final projection reaches the target cell as a singleton interval.",
      root: lastCorner,
      interval: { from: target, to: target },
      pathPrefix: optimalPath.slice(0, -1),
      rootCost: lastCost,
      target,
      overlays: [
        {
          id: "target-probe",
          from: lastCorner,
          to: target,
          tone: "probe",
          label: "goal probe",
        },
      ],
      trace: {
        action: `Project from ${lastCornerName} into the target cell.`,
        openSet: ["goal singleton"],
        generated: ["T"],
        result: "The target singleton is now the cheapest node.",
      },
    }),
    createStep({
      id: "accept-goal",
      title: "Accept the shortest path",
      kind: "Goal",
      description: "Expanding the target singleton terminates the search and reconstructs the path.",
      root: lastCorner,
      interval: { from: target, to: target },
      pathPrefix: optimalPath,
      rootCost: lastCost,
      target,
      overlays: [
        {
          id: "accepted-target",
          from: lastCorner,
          to: target,
          tone: "accepted",
          label: "finish",
        },
      ],
      trace: {
        action: "Pop T from the open set.",
        openSet: [],
        generated: [],
        result: `The path has ${optimalPath.length - 2} promoted corner root(s).`,
      },
    }),
  );

  return steps;
}

function createDirectSteps({
  bounds,
  optimalPath,
  start,
  target,
}: {
  bounds: Rect;
  optimalPath: Point[];
  start: Point;
  target: Point;
}) {
  const firstInterval = intervalBetween(start, target, bounds, 0);

  return [
    createStep({
      id: "seed-direct",
      title: "Seed the direct interval",
      kind: "Initial",
      description: "The start cell generates one interval that already has line of sight to T.",
      root: start,
      interval: firstInterval,
      pathPrefix: [start],
      rootCost: 0,
      target,
      overlays: [
        {
          id: "direct-seed",
          ...segmentFromInterval(firstInterval),
          tone: "candidate",
          label: "N0",
        },
      ],
      trace: {
        action: "Push the first interval into the open set.",
        openSet: ["N0: root S"],
        generated: ["N0"],
        result: "No obstacle has clipped the visibility cone.",
      },
    }),
    createStep({
      id: "test-direct",
      title: "Test direct visibility",
      kind: "Observable",
      description: "The target is inside the current visibility cone, so no corner root is needed.",
      root: start,
      interval: firstInterval,
      pathPrefix: [start],
      rootCost: 0,
      target,
      overlays: [
        {
          id: "direct-probe",
          from: start,
          to: target,
          tone: "probe",
          label: "visible",
        },
      ],
      trace: {
        action: "Check S -> T against the obstacle set.",
        openSet: [],
        generated: ["T"],
        result: "The segment is visible, so the target singleton is queued.",
      },
    }),
    createStep({
      id: "accept-direct",
      title: "Accept direct path",
      kind: "Goal",
      description: "The target singleton is popped and the straight path is returned.",
      root: start,
      interval: { from: target, to: target },
      pathPrefix: optimalPath,
      rootCost: 0,
      target,
      overlays: [
        {
          id: "direct-accepted",
          from: start,
          to: target,
          tone: "accepted",
          label: "finish",
        },
      ],
      trace: {
        action: "Pop T from the open set.",
        openSet: [],
        generated: [],
        result: "The exact path is the straight segment S -> T.",
      },
    }),
  ];
}

function createStep({
  description,
  id,
  interval,
  kind,
  overlays,
  pathPrefix,
  root,
  rootCost,
  target,
  title,
  trace,
}: Pick<
  IntervalStep,
  "description" | "id" | "interval" | "kind" | "overlays" | "pathPrefix" | "root" | "title" | "trace"
> & {
  rootCost: number;
  target: Point;
}): IntervalStep {
  const h = Math.min(
    distance(root, interval.from) + distance(interval.from, target),
    distance(root, interval.to) + distance(interval.to, target),
    distance(root, target),
  );

  return {
    description,
    f: rootCost + h,
    g: rootCost,
    h,
    id,
    interval,
    kind,
    overlays,
    pathPrefix,
    root,
    title,
    trace,
  };
}

function intervalBetween(root: Point, destination: Point, bounds: Rect, seed: number) {
  const dx = destination.x - root.x;
  const dy = destination.y - root.y;
  const length = Math.max(1, Math.hypot(dx, dy));
  const normal = {
    x: -dy / length,
    y: dx / length,
  };
  const centerRatio = 0.42 + (seed % 3) * 0.08;
  const center = {
    x: root.x + dx * centerRatio,
    y: root.y + dy * centerRatio,
  };
  const halfWidth = Math.max(28, Math.min(54, length * 0.12));

  return {
    from: clampPoint(
      {
        x: center.x + normal.x * halfWidth,
        y: center.y + normal.y * halfWidth,
      },
      bounds,
    ),
    to: clampPoint(
      {
        x: center.x - normal.x * halfWidth,
        y: center.y - normal.y * halfWidth,
      },
      bounds,
    ),
  };
}

function clampPoint(point: Point, bounds: Rect) {
  return {
    x: Math.max(bounds.x, Math.min(bounds.x + bounds.width, point.x)),
    y: Math.max(bounds.y, Math.min(bounds.y + bounds.height, point.y)),
  };
}

function segmentFromInterval(interval: { from: Point; to: Point }) {
  return {
    from: interval.from,
    to: interval.to,
  };
}
