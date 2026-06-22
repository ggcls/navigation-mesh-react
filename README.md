# Compromise-free Pathfinding

Interactive navigation-mesh pathfinding visualization inspired by the IJCAI 2017 paper
[Compromise-free Pathfinding on a Navigation Mesh](https://www.ijcai.org/proceedings/2017/0070.pdf)
by Michael L. Cui, Daniel D. Harabor, and Alban Grastien.

The app shows how a shortest path can be represented over a navigation mesh using
Polyanya-style interval nodes. It is built as a focused teaching visualization: the
scene computes exact paths for the bundled environments, then animates the interval
projection, clipping, root promotion, and goal acceptance steps that explain the
algorithmic model.

## Features

- Canvas-rendered navigation mesh, obstacles, portals, intervals, visibility cones,
  and computed paths.
- Four scenario difficulties: open field, two blockers, zigzag corridor, and slalom maze.
- Playback controls for stepping through the calculation or running it automatically.
- Display modes for Polyanya-style intervals, visibility graph edges, and a simple
  channel comparison.
- Metrics panel showing root, interval, `g`, `h`, `f`, direct-line distance,
  channel distance, and optimal path distance.
- Pure TypeScript data and geometry helpers, with rendering kept separate from
  pathfinding and React state.

## Getting Started

Requirements:

- Node.js `>=20.9.0`
- pnpm

Install dependencies:

```bash
pnpm install
```

Start the local development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## How It Works

`src/data/pathfinding-scenarios.ts` defines the source environments: stage bounds,
start and target points, obstacles, navigation-mesh breakpoints, and reference
channel paths.

`src/lib/pathfinding/create-pathfinding-scenarios.ts` expands those definitions into
runtime data:

- rectangular mesh cells are generated from mesh breakpoints;
- visibility graph points and edges are built from the start, target, and obstacle corners;
- an exact shortest path is computed for the current scene;
- direct, channel, and optimal distances are measured;
- Polyanya-style interval steps are created for playback.

`src/components/pathfinding/PathfindingExplorer.tsx` owns the selected scenario and
playback state. The canvas component delegates drawing to
`src/lib/canvas/pathfinding-scene.ts`, keeping rendering logic outside React.

## Adding A Scenario

Add a new item to `PATHFINDING_SCENARIOS` in
`src/data/pathfinding-scenarios.ts`.

Required fields:

- `id`, `label`, `difficulty`, and `description`
- `viewBox`, `stageSize`, and `bounds`
- `start` and `target`
- `obstacles`
- `navigationMesh.xBreakpoints` and `navigationMesh.yBreakpoints`
- `channelPath`

The generated scenario data is derived automatically by `createPathfindingScenarios`.

## Notes

This project is not a production-grade implementation of every detail in the paper.
It is an interactive explanation of the core ideas: interval nodes `(I, r)`, visible
successors, non-visible successors, taut corner promotion, and optimal path recovery.

For the original algorithm and proofs, read the IJCAI paper:
[Compromise-free Pathfinding on a Navigation Mesh](https://www.ijcai.org/proceedings/2017/0070.pdf).
