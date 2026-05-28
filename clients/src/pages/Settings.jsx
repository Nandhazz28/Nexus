import { useState } from "react";

export default function Settings() {
  const [engine, setEngine] = useState("both");
  const [threads, setThreads] = useState(4);
  const [apiLogging, setApiLogging] = useState(true);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/40 to-slate-950/40 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800/60 pb-6 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Terminal Settings
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Configure scanner integrations, operational microservices, and
              client interface properties.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-200 tracking-wide">
              Environment Profiles
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              System architecture declarations read from the active core
              environment configuration.
            </p>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 group hover:border-slate-800 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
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
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    UI Theme Context
                  </div>
                  <div className="text-sm font-medium text-slate-200 mt-0.5">
                    Dark Protocol
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-mono bg-slate-900 border border-slate-800 text-cyan-400 px-2.5 py-1 rounded-md uppercase tracking-wider">
                Immutable
              </span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 group hover:border-slate-800 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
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
                      d="M5 12h14M5 12a2 2 0 012-2h10a2 2 0 012 2m-14 0a2 2 0 002 2h10a2 2 0 002-2M7 4h10a2 2 0 012 2v1H7V6a2 2 0 012-2z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Core Microservice
                  </div>
                  <div className="text-sm font-medium text-slate-200 mt-0.5">
                    FastAPI Framework
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-mono text-slate-500 bg-slate-900 border border-slate-800/60 px-2.5 py-1 rounded-md">
                v0.110.0
              </span>
            </div>
          </div>
        </div>

        <div className="my-8 border-t border-slate-800/60" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-200 tracking-wide">
              Scanner Directives
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Configure parameters, scan targets, or adjust engines deployed
              during live audit sequences.
            </p>
          </div>

          <div className="md:col-span-2 space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block pl-0.5">
                Active Analysis Engines
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "nmap", label: "Nmap Only" },
                  { id: "openvas", label: "OpenVAS Only" },
                  { id: "both", label: "Hybrid Auditing" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEngine(opt.id)}
                    className={`p-3 text-xs font-medium rounded-xl border transition-all text-center ${
                      engine === opt.id
                        ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/40 shadow-[0_0_12px_-3px_rgba(6,182,212,0.15)]"
                        : "bg-slate-950/40 text-slate-400 border-slate-800/80 hover:border-slate-700/60"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-0.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                  Concurrent Worker Threads
                </label>
                <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded">
                  {threads} Tasks
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="16"
                value={threads}
                onChange={(e) => setThreads(parseInt(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-950 rounded-lg appearance-none h-2 border border-slate-800 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/40 border border-slate-800/80">
              <div className="space-y-0.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
                  Verbose API Telemetry Logs
                </label>
                <p className="text-[11px] text-slate-500 max-w-sm">
                  Record analytical transactions internally to provide rich
                  historic debugging tracking.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApiLogging(!apiLogging)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  apiLogging ? "bg-cyan-500" : "bg-slate-800"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                    apiLogging ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
