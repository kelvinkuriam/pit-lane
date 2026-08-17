import { useState, useEffect } from "react";

// a plain helper function — not a component, not a hook, just formatting logic,
// kept outside the component so it isn't recreated on every render
function formatElapsed(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function ActiveStint({ drivers, activeDriverId, stintStartTime, onStartStint, onEndStint, nextUpDriver }) {
  const [selectedDriverId, setSelectedDriverId] = useState("");
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!stintStartTime) return; // no active stint — nothing to tick

    const intervalId = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(intervalId); // always clear the old interval first
  }, [stintStartTime]); // re-run only when a NEW stint actually starts

  const activeDriver = drivers.find((d) => d.id === activeDriverId);
  const elapsedSeconds = stintStartTime ? Math.floor((now - stintStartTime) / 1000) : 0;

  function handleStart() {
    if (!selectedDriverId) return;
    onStartStint(selectedDriverId);
    setSelectedDriverId("");
  }

  return (
    <section className="bg-slate-900 rounded-lg p-4 space-y-3">
      <h2 className="text-lg font-semibold">Active Stint</h2>

      {nextUpDriver && !activeDriver && (
        <p className="text-sm text-slate-400">Next up: {nextUpDriver.name}</p>
      )}

      {activeDriver ? (
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-200 font-medium">{activeDriver.name} is on track</p>
            <p className="text-3xl font-mono text-emerald-400">{formatElapsed(elapsedSeconds)}</p>
          </div>
          <button
            onClick={onEndStint}
            className="bg-rose-600 hover:bg-rose-500 px-4 py-2 rounded font-medium"
          >
            End Stint
          </button>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-2">
          <label htmlFor="driver-select" className="sr-only">
            Select driver to start a stint
          </label>
          <select
            id="driver-select"
            value={selectedDriverId}
            onChange={(event) => setSelectedDriverId(event.target.value)}
            className="flex-1 rounded px-3 py-2 bg-slate-800 text-slate-100"
          >
            <option value="">Choose a driver…</option>
            {drivers.map((driver) => (
              <option key={driver.id} value={driver.id}>
                {driver.name}
              </option>
            ))}
          </select>
          <button
            onClick={handleStart}
            disabled={!selectedDriverId}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 px-4 py-2 rounded font-medium"
          >
            Start Stint
          </button>
        </div>
      )}
    </section>
  );
}

export default ActiveStint;