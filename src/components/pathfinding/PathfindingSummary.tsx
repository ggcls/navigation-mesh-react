const summaryItems = [
  {
    title: "Node model",
    body: "A node is written as (I, r): r is the root of the validated prefix, and I is an interval of visible points on a mesh edge.",
  },
  {
    title: "Successors",
    body: "The interval is projected into the adjacent convex polygon. Visible sections keep the same root; blocked sections use a corner as the new root.",
  },
  {
    title: "Optimality",
    body: "The displayed path is computed exactly for this scene, then connected to intervals to show the Polyanya mechanism without global preprocessing.",
  },
];

export default function PathfindingSummary() {
  return (
    <section className="grid gap-4 border-t border-zinc-200 py-6 lg:grid-cols-3">
      {summaryItems.map((item) => (
        <div key={item.title}>
          <h2 className="text-lg font-semibold text-zinc-950">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">{item.body}</p>
        </div>
      ))}
    </section>
  );
}
