import { useState } from "react";
import { startScan } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

export default function ScanForm({ setResult }) {
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleScan = async (e) => {
    e.preventDefault();
    if (!target.trim()) {
      setError(
        "A destination target address is required to point the diagnostic array.",
      );
      return;
    }

    try {
      setError("");
      setLoading(true);
      const response = await startScan(target.trim());
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "The scan routine dropped connection or target rejected initialization.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/40 to-slate-950/40 backdrop-blur-xl p-6 sm:p-8 shadow-2xl mt-6 antialiased selection:bg-cyan-500/30 selection:text-cyan-200 group">
      <div className="absolute top-0 right-0 -mt-6 -mr-6 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="border-b border-slate-800/60 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-slate-950 border border-slate-900 text-cyan-400 shadow-inner">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.254.588 1.81l-3.974 2.89a1 1 0 00-.364 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.974-2.89a1 1 0 00-1.176 0l-3.974 2.89c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118l-3.974-2.89c-.773-.556-.374-1.81.588-1.81h4.906a1 1 0 00.95-.69l1.519-4.674z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-bold tracking-tight text-slate-200">
            Vulnerability Target Array
          </h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Deploy structured mapping algorithms to extract listening
          infrastructure profiles.
        </p>
      </div>

      <form onSubmit={handleScan} className="space-y-4">
        {error && (
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium animate-fadeIn">
            <svg
              className="h-4 w-4 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 pointer-events-none">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
            </span>
            <input
              type="text"
              disabled={loading}
              placeholder="e.g., target-node.io or 10.0.4.12"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all pl-11 pr-4 py-3.5 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 active:scale-[0.99] transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2 shrink-0 group-hover:scale-[1.01]"
          >
            {loading ? (
              <span>Auditing...</span>
            ) : (
              <>
                <span>Initialize Scan</span>
                <svg
                  className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>

      {loading && <LoadingSpinner />}
    </div>
  );
}
