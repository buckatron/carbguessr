const SEGMENT_COLORS = [
  "bg-amber-500",
  "bg-sky-500",
  "bg-violet-500",
  "bg-teal-500",
  "bg-orange-500",
];

export default function CarbBreakdownBar({ breakdown }) {
  const positive = breakdown.filter((b) => b.carbs_g > 0);

  return (
    <div className="mt-6">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        Carb breakdown
      </p>
      <div
        className="mt-2 flex h-12 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-inner"
        role="img"
        aria-label="Carbohydrate breakdown by ingredient"
      >
        {positive.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-xs text-slate-500">
            No carb data
          </div>
        ) : (
          positive.map((item, i) => {
            const color = SEGMENT_COLORS[i % SEGMENT_COLORS.length];
            return (
              <div
                key={`${item.ingredient}-${i}`}
                className={`${color} flex min-w-0 items-center justify-center px-1 text-center text-[10px] font-semibold leading-tight text-white sm:text-xs`}
                style={{ flex: `${item.carbs_g} 1 0%` }}
                title={`${item.ingredient}: ${item.carbs_g}g`}
              >
                <span className="line-clamp-2 break-words">
                  {item.ingredient} · {item.carbs_g}g
                </span>
              </div>
            );
          })
        )}
      </div>
      <ul className="mt-3 space-y-1 text-sm text-slate-700">
        {breakdown.map((item, i) => {
          const colorClass = SEGMENT_COLORS[i % SEGMENT_COLORS.length];
          return (
            <li key={`leg-${item.ingredient}-${i}`} className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${colorClass}`}
                aria-hidden
              />
              <span>
                {item.ingredient}: <strong>{item.carbs_g}g</strong>
                {item.carbs_g === 0 ? " (trace)" : ""}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
