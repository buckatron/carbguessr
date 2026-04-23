function buildUrl(path, searchParams) {
  const base = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
  if (!base) {
    throw new Error("VITE_API_URL is missing. Add it to frontend/.env (see README).");
  }
  const rel = path.startsWith("/") ? path.slice(1) : path;
  const u = new URL(rel, `${base}/`);
  if (searchParams) {
    Object.entries(searchParams).forEach(([k, v]) => {
      if (v !== undefined && v !== null) u.searchParams.set(k, String(v));
    });
  }
  return u.toString();
}

export async function fetchRound(sessionId, roundNumber) {
  const res = await fetch(
    buildUrl("/round", { session_id: sessionId, round_number: roundNumber })
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json();
}

export async function postGuess(payload) {
  const res = await fetch(buildUrl("/guess"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json();
}

export async function fetchSummary(sessionId) {
  const res = await fetch(buildUrl("/summary", { session_id: sessionId }));
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json();
}
