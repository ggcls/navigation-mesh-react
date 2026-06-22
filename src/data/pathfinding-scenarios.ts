import type { PathfindingScenarioDefinition } from "@/types/pathfinding";

export const PATHFINDING_PAPER_URL = "https://www.ijcai.org/proceedings/2017/0070.pdf";

const viewBox = "0 0 760 460";
const stageSize = {
  width: 760,
  height: 460,
};
const bounds = {
  x: 40,
  y: 60,
  width: 680,
  height: 340,
};

export const PATHFINDING_SCENARIOS: PathfindingScenarioDefinition[] = [
  {
    id: "easy-direct",
    label: "Open field",
    difficulty: "Easy",
    description: "A direct line-of-sight case with no obstacle corners to promote.",
    viewBox,
    stageSize,
    bounds,
    start: { x: 95, y: 330 },
    target: { x: 680, y: 125 },
    obstacles: [],
    navigationMesh: {
      xBreakpoints: [40, 720],
      yBreakpoints: [60, 400],
    },
    channelPath: [
      { x: 95, y: 330 },
      { x: 680, y: 125 },
    ],
  },
  {
    id: "medium-two-blockers",
    label: "Two blockers",
    difficulty: "Medium",
    description: "A compact scene with two rectangular obstacles and two taut corner promotions.",
    viewBox,
    stageSize,
    bounds,
    start: { x: 95, y: 140 },
    target: { x: 690, y: 335 },
    obstacles: [
      {
        id: "o1",
        label: "O1",
        points: [
          { x: 250, y: 80 },
          { x: 385, y: 80 },
          { x: 385, y: 230 },
          { x: 250, y: 230 },
        ],
      },
      {
        id: "o2",
        label: "O2",
        points: [
          { x: 450, y: 250 },
          { x: 590, y: 250 },
          { x: 590, y: 370 },
          { x: 450, y: 370 },
        ],
      },
    ],
    navigationMesh: {
      xBreakpoints: [40, 250, 385, 450, 590, 720],
      yBreakpoints: [60, 80, 230, 250, 370, 400],
    },
    channelPath: [
      { x: 95, y: 140 },
      { x: 145, y: 240 },
      { x: 610, y: 240 },
      { x: 650, y: 310 },
      { x: 690, y: 335 },
    ],
  },
  {
    id: "complex-zigzag",
    label: "Zigzag corridor",
    difficulty: "Complex",
    description: "A wider visibility graph where several candidate branches compete before culling.",
    viewBox,
    stageSize,
    bounds,
    start: { x: 80, y: 330 },
    target: { x: 700, y: 130 },
    obstacles: [
      {
        id: "o1",
        label: "O1",
        points: [
          { x: 170, y: 110 },
          { x: 300, y: 110 },
          { x: 300, y: 215 },
          { x: 170, y: 215 },
        ],
      },
      {
        id: "o2",
        label: "O2",
        points: [
          { x: 355, y: 250 },
          { x: 500, y: 250 },
          { x: 500, y: 360 },
          { x: 355, y: 360 },
        ],
      },
      {
        id: "o3",
        label: "O3",
        points: [
          { x: 545, y: 90 },
          { x: 640, y: 90 },
          { x: 640, y: 225 },
          { x: 545, y: 225 },
        ],
      },
    ],
    navigationMesh: {
      xBreakpoints: [40, 170, 300, 355, 500, 545, 640, 720],
      yBreakpoints: [60, 90, 110, 215, 225, 250, 360, 400],
    },
    channelPath: [
      { x: 80, y: 330 },
      { x: 325, y: 230 },
      { x: 520, y: 235 },
      { x: 665, y: 115 },
      { x: 700, y: 130 },
    ],
  },
  {
    id: "ultra-slalom",
    label: "Slalom maze",
    difficulty: "Ultra Complex",
    description: "A dense scene with more portals, clipped cones, and promoted roots.",
    viewBox,
    stageSize,
    bounds,
    start: { x: 75, y: 95 },
    target: { x: 700, y: 365 },
    obstacles: [
      {
        id: "o1",
        label: "O1",
        points: [
          { x: 155, y: 60 },
          { x: 245, y: 60 },
          { x: 245, y: 210 },
          { x: 155, y: 210 },
        ],
      },
      {
        id: "o2",
        label: "O2",
        points: [
          { x: 285, y: 250 },
          { x: 390, y: 250 },
          { x: 390, y: 400 },
          { x: 285, y: 400 },
        ],
      },
      {
        id: "o3",
        label: "O3",
        points: [
          { x: 430, y: 80 },
          { x: 520, y: 80 },
          { x: 520, y: 230 },
          { x: 430, y: 230 },
        ],
      },
      {
        id: "o4",
        label: "O4",
        points: [
          { x: 550, y: 270 },
          { x: 650, y: 270 },
          { x: 650, y: 385 },
          { x: 550, y: 385 },
        ],
      },
      {
        id: "o5",
        label: "O5",
        points: [
          { x: 255, y: 115 },
          { x: 350, y: 115 },
          { x: 350, y: 190 },
          { x: 255, y: 190 },
        ],
      },
    ],
    navigationMesh: {
      xBreakpoints: [40, 155, 245, 255, 285, 350, 390, 430, 520, 550, 650, 720],
      yBreakpoints: [60, 80, 95, 115, 190, 210, 230, 250, 270, 385, 400],
    },
    channelPath: [
      { x: 75, y: 95 },
      { x: 250, y: 230 },
      { x: 410, y: 235 },
      { x: 535, y: 250 },
      { x: 670, y: 330 },
      { x: 700, y: 365 },
    ],
  },
];
