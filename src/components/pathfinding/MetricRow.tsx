export default function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-3">
      <dt className="text-zinc-500">{label}</dt>
      <dd className="max-w-[190px] text-right font-semibold text-zinc-900">{value}</dd>
    </div>
  );
}
