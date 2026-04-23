import { errorTextClass } from "../errorStyles.js";

export default function SummaryScreen({ summary, onPlayAgain }) {
  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <h2 className="text-center text-2xl font-bold text-slate-900">Game over</h2>
      <p className="mt-2 text-center text-slate-600">Here is how you did across five rounds.</p>

      <p className="mt-10 text-center text-sm font-medium uppercase tracking-wide text-slate-500">
        Average error
      </p>
      <p className="text-center text-5xl font-extrabold tracking-tight text-slate-900">
        {summary.average_error_g}g
      </p>

      <div className="mt-10 space-y-3">
        {summary.rounds.map((r) => (
          <div
            key={r.round_number}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">Round {r.round_number}</p>
                <p className="mt-0.5 font-semibold text-slate-900">{r.food_name}</p>
              </div>
              <p className={`shrink-0 text-sm font-bold ${errorTextClass(r.error_g)}`}>
                {r.error_g}g
              </p>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Guess <strong>{r.guess_g}g</strong> · Actual <strong>{r.actual_g}g</strong>
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onPlayAgain}
        className="mt-10 w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow-sm hover:bg-emerald-700"
      >
        Play Again
      </button>
    </div>
  );
}
