export type Point = {
  x: number;
  y: number;
};

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type StageSize = {
  width: number;
  height: number;
};

export type MeshCell = {
  id: string;
  points: Point[];
};

export type Obstacle = {
  id: string;
  label: string;
  points: Point[];
};

export type GraphPointKind = "start" | "target" | "corner";

export type GraphPoint = {
  id: string;
  label: string;
  kind: GraphPointKind;
  point: Point;
};

export type VisibilityEdge = {
  id: string;
  from: Point;
  to: Point;
  length: number;
};

export type DisplayMode = "polyanya" | "visibility-graph" | "channel";

export type DisplayModeOption = {
  id: DisplayMode;
  label: string;
};

export type ScenarioDifficulty = "Easy" | "Medium" | "Complex" | "Ultra Complex";

export type PathfindingScenarioDefinition = {
  id: string;
  label: string;
  difficulty: ScenarioDifficulty;
  description: string;
  viewBox: string;
  stageSize: StageSize;
  bounds: Rect;
  start: Point;
  target: Point;
  obstacles: Obstacle[];
  navigationMesh: {
    xBreakpoints: number[];
    yBreakpoints: number[];
  };
  channelPath: Point[];
};

export type IntervalStepKind = "Initial" | "Observable" | "Non-observable" | "Goal";

export type OverlayTone = "probe" | "candidate" | "blocked" | "accepted";

export type OverlaySegment = {
  id: string;
  from: Point;
  to: Point;
  tone: OverlayTone;
  label?: string;
};

export type CalculationTrace = {
  action: string;
  openSet: string[];
  generated: string[];
  result: string;
};

export type Interval = {
  from: Point;
  to: Point;
};

export type IntervalStep = {
  id: string;
  title: string;
  kind: IntervalStepKind;
  description: string;
  root: Point;
  interval: Interval;
  pathPrefix: Point[];
  g: number;
  h: number;
  f: number;
  overlays: OverlaySegment[];
  trace: CalculationTrace;
};

export type PathfindingScenarioData = {
  id: string;
  label: string;
  difficulty: ScenarioDifficulty;
  description: string;
  viewBox: string;
  stageSize: StageSize;
  bounds: Rect;
  start: Point;
  target: Point;
  meshCells: MeshCell[];
  obstacles: Obstacle[];
  visibilityEdges: VisibilityEdge[];
  optimalPath: Point[];
  optimalDistance: number;
  channelPath: Point[];
  channelDistance: number;
  directDistance: number;
  directVisible: boolean;
  steps: IntervalStep[];
};

export type ShortestPathResult = {
  path: Point[];
  distance: number;
};
