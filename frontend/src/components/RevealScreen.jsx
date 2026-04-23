import CarbBreakdownBar from "./CarbBreakdownBar.jsx";
import { errorBgClass, errorTextClass } from "../errorStyles.js";

export default function RevealScreen({
  food,
  guessG,
  correctG,
  errorG,
  breakdown,
  roundNumber,
  onNext,
  busy,
  error,
}) {
  const isLast = roundNumber >= 5;
  const errClass = errorTextClass(errorG);
  const errBg = errorBgClass(errorG);

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <p className="text-center text-sm font-medium text-slate-500">
        Round {roundNumber} of 5
      </p>

      <div className="mt-3 overflow-hidden rounded-xl bg-slate-200">
        <img
          src={food.image_url}
          alt=""
          className="mx-auto max-h-[220px] w-full object-cover sm:max-h-[260px]"
        />
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">{food.portion_description}</p>

      <div className="mt-6 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl border border-slate-200 bg-white px-3 py-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Your guess
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{guessG}g</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-3 py-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Actual</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{correctG}g</p>
        </div>
      </div>

      <div className={`mt-4 rounded-xl border px-4 py-3 text-center ${errBg} border-slate-200`}>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Error</p>
        <p className={`mt-1 text-xl font-bold ${errClass}`}>{errorG}g</p>
      </div>

      <CarbBreakdownBar breakdown={breakdown} />

      {error ? (
        <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>
      ) : null}

      <button
        type="button"
        onClick={onNext}
        disabled={busy}
        className="mt-8 w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Loading…" : isLast ? "See Results" : "Next Round"}
      </button>
    </div>
  );
}
