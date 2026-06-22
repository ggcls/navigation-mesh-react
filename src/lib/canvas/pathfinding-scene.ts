import type {
  DisplayMode,
  Interval,
  IntervalStep,
  OverlaySegment,
  OverlayTone,
  PathfindingScenarioData,
  Point,
} from "@/types/pathfinding";
import { centroid, samePoint } from "@/lib/geometry";

const meshFills = ["#e8f5ff", "#eaf8ef", "#fff4e6", "#f7f8fb"];
const overlayStyles: Record<OverlayTone, { color: string; width: number; dash?: number[] }> = {
  probe: { color: "#2563eb", width: 2, dash: [7, 7] },
  candidate: { color: "#d97706", width: 6, dash: [10, 7] },
  blocked: { color: "#dc2626", width: 4, dash: [5, 5] },
  accepted: { color: "#0f766e", width: 6 },
};

export function drawPathfindingScene({
  context,
  data,
  displayMode,
  step,
}: {
  context: CanvasRenderingContext2D;
  data: PathfindingScenarioData;
  displayMode: DisplayMode;
  step: IntervalStep;
}) {
  context.clearRect(0, 0, data.stageSize.width, data.stageSize.height);
  context.fillStyle = "#f8fafc";
  context.fillRect(0, 0, data.stageSize.width, data.stageSize.height);

  drawBounds(context, data);
  drawMesh(context, data);

  if (displayMode === "visibility-graph") {
    drawVisibilityGraph(context, data);
  }

  if (displayMode === "channel") {
    drawChannel(context, data);
  }

  if (displayMode === "polyanya") {
    drawIntervalOverlay(context, step);
  }

  drawObstacles(context, data);
  drawOptimalPath(context, data, displayMode === "polyanya" ? 0.28 : 1);

  if (displayMode === "polyanya") {
    drawPath(context, step.pathPrefix, {
      color: "#0f766e",
      width: 6,
    });
  }

  data.optimalPath.slice(1, -1).forEach((corner, index) => {
    drawMarker(context, corner, `c${index + 1}`, "#e11d48");
  });
  drawMarker(context, data.start, "S", "#2563eb");
  drawMarker(context, data.target, "T", "#16a34a");
}

function drawBounds(context: CanvasRenderingContext2D, data: PathfindingScenarioData) {
  context.fillStyle = "#ffffff";
  context.strokeStyle = "#18181b";
  context.lineWidth = 2;
  context.fillRect(data.bounds.x, data.bounds.y, data.bounds.width, data.bounds.height);
  context.strokeRect(data.bounds.x, data.bounds.y, data.bounds.width, data.bounds.height);
}

function drawMesh(context: CanvasRenderingContext2D, data: PathfindingScenarioData) {
  data.meshCells.forEach((cell, index) => {
    drawPolygon(context, cell.points, {
      fill: meshFills[index % meshFills.length] ?? "#e8f5ff",
      stroke: "#b8c2cc",
      width: 1,
    });
  });
}

function drawVisibilityGraph(context: CanvasRenderingContext2D, data: PathfindingScenarioData) {
  data.visibilityEdges.forEach((edge) => {
    drawSegment(context, edge.from, edge.to, {
      color: "#64748b",
      width: 1.5,
      alpha: 0.42,
    });
  });
}

function drawChannel(context: CanvasRenderingContext2D, data: PathfindingScenarioData) {
  drawPath(context, data.channelPath, {
    color: "#d97706",
    dash: [12, 8],
    width: 5,
  });
  drawSegment(context, data.start, data.target, {
    alpha: 0.42,
    color: "#ef4444",
    dash: [8, 8],
    width: 3,
  });
}

function drawIntervalOverlay(context: CanvasRenderingContext2D, step: IntervalStep) {
  step.overlays.forEach((overlay) => drawOverlaySegment(context, overlay));

  if (samePoint(step.interval.from, step.interval.to)) {
    context.save();
    context.beginPath();
    context.arc(step.interval.from.x, step.interval.from.y, 22, 0, Math.PI * 2);
    context.strokeStyle = "#0f766e";
    context.lineWidth = 5;
    context.stroke();
    context.restore();
  } else {
    drawProjectedInterval(context, step.root, step.interval);
  }

  context.save();
  context.beginPath();
  context.arc(step.root.x, step.root.y, 10, 0, Math.PI * 2);
  context.fillStyle = "#ffffff";
  context.strokeStyle = "#0f766e";
  context.lineWidth = 4;
  context.fill();
  context.stroke();
  context.restore();
}

function drawProjectedInterval(context: CanvasRenderingContext2D, root: Point, interval: Interval) {
  drawPolygon(context, [root, interval.from, interval.to], {
    fill: "#14b8a6",
    alpha: 0.16,
  });
  drawSegment(context, root, interval.from, {
    color: "#0f766e",
    dash: [7, 7],
    width: 2,
  });
  drawSegment(context, root, interval.to, {
    color: "#0f766e",
    dash: [7, 7],
    width: 2,
  });
  drawSegment(context, interval.from, interval.to, {
    color: "#0f766e",
    width: 8,
  });
  drawSegment(context, interval.from, interval.to, {
    color: "#99f6e4",
    width: 3,
  });
}

function drawOverlaySegment(context: CanvasRenderingContext2D, overlay: OverlaySegment) {
  const style = overlayStyles[overlay.tone];
  const midpoint = {
    x: (overlay.from.x + overlay.to.x) / 2,
    y: (overlay.from.y + overlay.to.y) / 2,
  };

  drawSegment(context, overlay.from, overlay.to, {
    alpha: 0.18,
    color: style.color,
    dash: style.dash,
    width: style.width + 4,
  });
  drawSegment(context, overlay.from, overlay.to, {
    color: style.color,
    dash: style.dash,
    width: style.width,
  });

  if (overlay.label) {
    drawText(context, overlay.label, midpoint.x, midpoint.y - 10, {
      align: "center",
      color: style.color,
      font: "800 13px Arial",
      stroke: "#ffffff",
    });
  }
}

function drawObstacles(context: CanvasRenderingContext2D, data: PathfindingScenarioData) {
  data.obstacles.forEach((obstacle) => {
    const center = centroid(obstacle.points);

    drawPolygon(context, obstacle.points, {
      fill: "#252a31",
      stroke: "#111827",
      width: 2,
    });
    drawText(context, obstacle.label, center.x, center.y + 5, {
      align: "center",
      color: "#f8fafc",
      font: "700 16px Arial",
    });
  });
}

function drawOptimalPath(
  context: CanvasRenderingContext2D,
  data: PathfindingScenarioData,
  alpha: number,
) {
  drawPath(context, data.optimalPath, {
    alpha,
    color: "#ffffff",
    width: 10,
  });
  drawPath(context, data.optimalPath, {
    alpha,
    color: "#e11d48",
    width: 5,
  });
}

function drawMarker(
  context: CanvasRenderingContext2D,
  point: Point,
  label: string,
  stroke: string,
) {
  context.save();
  context.beginPath();
  context.arc(point.x, point.y, 12, 0, Math.PI * 2);
  context.fillStyle = "#ffffff";
  context.strokeStyle = stroke;
  context.lineWidth = 4;
  context.fill();
  context.stroke();
  context.restore();

  drawText(context, label, point.x, point.y - 18, {
    align: "center",
    color: "#111827",
    font: "800 15px Arial",
    stroke: "#ffffff",
  });
}

function drawPolygon(
  context: CanvasRenderingContext2D,
  points: Point[],
  options: { alpha?: number; fill?: string; stroke?: string; width?: number },
) {
  if (points.length === 0) {
    return;
  }

  context.save();
  context.globalAlpha = options.alpha ?? 1;
  context.beginPath();
  context.moveTo(points[0]?.x ?? 0, points[0]?.y ?? 0);
  points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.closePath();

  if (options.fill) {
    context.fillStyle = options.fill;
    context.fill();
  }

  if (options.stroke) {
    context.strokeStyle = options.stroke;
    context.lineWidth = options.width ?? 1;
    context.stroke();
  }

  context.restore();
}

function drawPath(
  context: CanvasRenderingContext2D,
  points: Point[],
  options: { alpha?: number; color: string; dash?: number[]; width: number },
) {
  if (points.length < 2) {
    return;
  }

  context.save();
  context.globalAlpha = options.alpha ?? 1;
  context.beginPath();
  context.moveTo(points[0]?.x ?? 0, points[0]?.y ?? 0);
  points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.strokeStyle = options.color;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.lineWidth = options.width;
  context.setLineDash(options.dash ?? []);
  context.stroke();
  context.restore();
}

function drawSegment(
  context: CanvasRenderingContext2D,
  from: Point,
  to: Point,
  options: { alpha?: number; color: string; dash?: number[]; width: number },
) {
  drawPath(context, [from, to], options);
}

function drawText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  options: {
    align: CanvasTextAlign;
    color: string;
    font: string;
    stroke?: string;
  },
) {
  context.save();
  context.font = options.font;
  context.textAlign = options.align;
  context.textBaseline = "middle";

  if (options.stroke) {
    context.lineJoin = "round";
    context.lineWidth = 4;
    context.strokeStyle = options.stroke;
    context.strokeText(text, x, y);
  }

  context.fillStyle = options.color;
  context.fillText(text, x, y);
  context.restore();
}
