import PathfindingExplorer from "@/components/pathfinding/PathfindingExplorer";
import PathfindingSummary from "@/components/pathfinding/PathfindingSummary";
import { PATHFINDING_PAPER_URL } from "@/data/pathfinding-scenarios";
import { createPathfindingScenarios } from "@/lib/pathfinding/create-pathfinding-scenarios";

const scenarios = createPathfindingScenarios();

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f7f8] text-zinc-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-zinc-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold text-blue-700">Polyanya / IJCAI 2017</p>
            <h1 className="mt-2 max-w-4xl text-4xl font-semibold leading-tight text-zinc-950">
              Compromise-free pathfinding on a navigation mesh
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600">
              A geometric shortest-path visualization: the navigation mesh is made of convex polygons, the
              optimal path wraps around taut obstacle corners, and Polyanya-style nodes work with
              visible intervals instead of isolated points.
            </p>
          </div>
          <a
            className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
            href={PATHFINDING_PAPER_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            Read paper
          </a>
        </header>

        <PathfindingExplorer scenarios={scenarios} />

        <PathfindingSummary />
      </div>
    </main>
  );
}
