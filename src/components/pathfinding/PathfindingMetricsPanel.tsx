import type { IntervalStep, PathfindingScenarioData } from "@/types/pathfinding";
import { formatDistance, formatPoint } from "@/lib/format";
import MetricRow from "@/components/pathfinding/MetricRow";

export default function PathfindingMetricsPanel({
  data,
  step,
}: {
  data: PathfindingScenarioData;
  step: IntervalStep;
}) {
  return (
    <aside className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="border-b border-zinc-200 pb-5">
        <p className="text-sm font-semibold text-blue-700">{step.kind}</p>
        <h2 className="mt-2 text-2xl font-semibold text-zinc-950">{step.title}</h2>
        <p className="mt-3 text-sm leading-6 text-zinc-600">{step.description}</p>
      </div>

      <div className="border-b border-zinc-200 py-5">
        <h3 className="text-base font-semibold text-zinc-950">Algorithm trace</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">{step.trace.action}</p>
        <TraceList label="Open set" items={step.trace.openSet} fallback="empty" />
        <TraceList label="Generated" items={step.trace.generated} fallback="none" />
        <p className="mt-3 rounded-lg bg-zinc-50 px-3 py-2 text-sm font-medium leading-6 text-zinc-700">
          {step.trace.result}
        </p>
      </div>

      <dl className="divide-y divide-zinc-200 text-sm">
        <MetricRow label="Root r" value={formatPoint(step.root)} />
        <MetricRow
          label="Interval I"
          value={`${formatPoint(step.interval.from)} -> ${formatPoint(step.interval.to)}`}
        />
        <MetricRow label="g(r)" value={formatDistance(step.g)} />
        <MetricRow label="h(r, I, T)" value={formatDistance(step.h)} />
        <MetricRow label="f = g + h" value={formatDistance(step.f)} />
      </dl>

      <div className="mt-5 border-t border-zinc-200 pt-5">
        <h3 className="text-base font-semibold text-zinc-950">Computed result</h3>
        <dl className="mt-3 divide-y divide-zinc-200 text-sm">
          <MetricRow label="Direct line" value={data.directVisible ? "visible" : "blocked"} />
          <MetricRow label="Straight-line distance" value={formatDistance(data.directDistance)} />
          <MetricRow label="Simple channel" value={formatDistance(data.channelDistance)} />
          <MetricRow label="Optimal path" value={formatDistance(data.optimalDistance)} />
        </dl>
      </div>
    </aside>
  );
}

function TraceList({
  fallback,
  items,
  label,
}: {
  fallback: string;
  items: string[];
  label: string;
}) {
  return (
    <div className="mt-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.length > 0 ? (
          items.map((item) => (
            <span
              className="rounded-md border border-zinc-200 bg-white px-2 py-1 text-xs font-semibold text-zinc-700"
              key={item}
            >
              {item}
            </span>
          ))
        ) : (
          <span className="rounded-md border border-zinc-200 bg-white px-2 py-1 text-xs font-semibold text-zinc-400">
            {fallback}
          </span>
        )}
      </div>
    </div>
  );
}
