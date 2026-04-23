export default function StartScreen({ onStart, busy, error }) {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center px-4 py-10">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          CarbGuessr
        </h1>
        <p className="mt-3 text-lg text-slate-600">Train your eye. Guess the carbs.</p>
        {error ? (
          <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>
        ) : null}
        <button
          type="button"
          onClick={onStart}
          disabled={busy}
          className="mt-10 w-full rounded-xl bg-emerald-600 px-6 py-3 text-lg font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? "Loading…" : "Start"}
        </button>
      </div>
    </div>
  );
}
