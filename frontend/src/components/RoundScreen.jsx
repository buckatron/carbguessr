import { useState } from "react";

export default function RoundScreen({
  roundNumber,
  food,
  onSubmitGuess,
  busy,
  error,
}) {
  const [guess, setGuess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const n = parseInt(guess, 10);
    if (Number.isNaN(n) || n < 0 || n > 300) return;
    onSubmitGuess(n);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <p className="text-center text-sm font-medium text-slate-500">
        Round {roundNumber} of 5
      </p>
      <h2 className="mt-1 text-center text-lg font-semibold text-slate-900">{food.name}</h2>

      <div className="mt-4 overflow-hidden rounded-2xl bg-slate-200 shadow-inner">
        <img
          src={food.image_url}
          alt=""
          className="h-[min(350px,50vh)] w-full object-cover"
        />
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">{food.portion_description}</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          Your guess (grams of carbs)
          <input
            type="number"
            min={0}
            max={300}
            step={1}
            inputMode="numeric"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-3 text-lg shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            required
          />
        </label>
        {error ? (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>
        ) : null}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? "Submitting…" : "Submit"}
        </button>
      </form>
    </div>
  );
}
