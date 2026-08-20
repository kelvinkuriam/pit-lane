
import { useState } from "react";

function SessionLog({ log, onLogStop, hasDriverContext }) {
  const [durationInput, setDurationInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const seconds = Number(durationInput);
    if (!seconds || seconds <= 0) return; // ignore blank, zero, or negative durations
    onLogStop(seconds);
    setDurationInput("");
  }

  // derived, not stored — the log is already appended in the order things
  // happened, so this sort is a safety net for display, not a second source
  // of truth about ordering
  const sortedLog = [...log].sort((a, b) => a.timestamp - b.timestamp);

  return (
    <section className="bg-slate-900 rounded-lg p-4 space-y-3">
      <h2 className="text-lg font-semibold">Session Log</h2>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor="stop-duration" className="sr-only">
          Pit stop duration in seconds
        </label>
        <input
          id="stop-duration"
          type="number"
          min="0"
          step="0.1"
          value={durationInput}
          onChange={(event) => setDurationInput(event.target.value)}
          placeholder="Stop duration (sec)"
          disabled={!hasDriverContext}
          className="flex-1 rounded px-3 py-2 bg-slate-800 text-slate-100 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!hasDriverContext}
          className="bg-amber-600 hover:bg-amber-500 disabled:bg-slate-700 disabled:text-slate-500 px-4 py-2 rounded font-medium"
        >
          Log Stop
        </button>
      </form>

      {sortedLog.length === 0 ? (
        <p className="text-slate-400 text-sm">
          No stints or stops logged yet — they'll appear here in order as the session runs.
        </p>
      ) : (
        <ul className="space-y-1">
          {sortedLog.map((entry) => (
            <li
              key={entry.id}
              className="flex justify-between text-sm text-slate-200 px-2 py-1 rounded bg-slate-800/50"
            >
              <span>
                {entry.driverName} — {entry.type === "stint" ? "stint" : "pit stop"}
              </span>
              <span className="font-mono">{entry.seconds}s</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default SessionLog;