import { useCallback, useState } from "react";
import { fetchRound, fetchSummary, postGuess } from "./api.js";
import StartScreen from "./components/StartScreen.jsx";
import RoundScreen from "./components/RoundScreen.jsx";
import RevealScreen from "./components/RevealScreen.jsx";
import SummaryScreen from "./components/SummaryScreen.jsx";

function newSessionId() {
  return crypto.randomUUID();
}

export default function App() {
  const [sessionId, setSessionId] = useState(() => newSessionId());
  const [phase, setPhase] = useState("start");
  const [currentRound, setCurrentRound] = useState(1);
  const [roundFood, setRoundFood] = useState(null);
  const [reveal, setReveal] = useState(null);
  const [summary, setSummary] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const startRound = useCallback(
    async (round) => {
      setError("");
      setBusy(true);
      try {
        const food = await fetchRound(sessionId, round);
        setRoundFood(food);
        setCurrentRound(round);
        setPhase("round");
      } catch (e) {
        setError(e.message || "Could not start round.");
      } finally {
        setBusy(false);
      }
    },
    [sessionId]
  );

  const handleStart = () => {
    startRound(1);
  };

  const handleSubmitGuess = async (guessG) => {
    setError("");
    setBusy(true);
    try {
      const res = await postGuess({
        session_id: sessionId,
        round_number: currentRound,
        food_id: roundFood.id,
        guess_g: guessG,
      });
      setReveal({
        guessG,
        correctG: res.correct_g,
        errorG: res.error_g,
        breakdown: res.breakdown,
        portionDescription: res.portion_description,
      });
      setPhase("reveal");
    } catch (e) {
      setError(e.message || "Guess could not be saved.");
    } finally {
      setBusy(false);
    }
  };

  const handleRevealNext = async () => {
    if (currentRound >= 5) {
      setError("");
      setBusy(true);
      try {
        const s = await fetchSummary(sessionId);
        setSummary(s);
        setPhase("summary");
      } catch (e) {
        setError(e.message || "Could not load summary.");
      } finally {
        setBusy(false);
      }
      return;
    }
    await startRound(currentRound + 1);
    setReveal(null);
  };

  const handlePlayAgain = () => {
    setSessionId(newSessionId());
    setPhase("start");
    setCurrentRound(1);
    setRoundFood(null);
    setReveal(null);
    setSummary(null);
    setError("");
  };

  return (
    <div className="min-h-[100dvh] pb-6">
      {phase === "start" ? (
        <StartScreen onStart={handleStart} busy={busy} error={error} />
      ) : null}

      {phase === "round" && roundFood ? (
        <RoundScreen
          roundNumber={currentRound}
          food={roundFood}
          onSubmitGuess={handleSubmitGuess}
          busy={busy}
          error={error}
        />
      ) : null}

      {phase === "reveal" && roundFood && reveal ? (
        <RevealScreen
          food={{
            ...roundFood,
            portion_description: reveal.portionDescription,
          }}
          guessG={reveal.guessG}
          correctG={reveal.correctG}
          errorG={reveal.errorG}
          breakdown={reveal.breakdown}
          roundNumber={currentRound}
          onNext={handleRevealNext}
          busy={busy}
          error={error}
        />
      ) : null}

      {phase === "summary" && summary ? (
        <SummaryScreen summary={summary} onPlayAgain={handlePlayAgain} />
      ) : null}
    </div>
  );
}
