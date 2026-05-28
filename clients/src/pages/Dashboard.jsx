import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ScanForm from "../components/ScanForm";
import ResultCard from "../components/ResultCard";

export default function Dashboard() {
  const [result, setResult] = useState(null);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto backdrop-blur-3xl">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-r from-slate-900/50 to-slate-950/50 p-6 sm:p-8">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-4 -ml-4 h-32 w-32 rounded-full bg-fuchsia-500/10 blur-3xl pointer-events-none" />

            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  Security Command Center
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                  Monitor network vulnerabilities, manage ongoing scans, and
                  audit system threats in real-time.
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Live System Monitoring
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <StatCard
              title="Scans Executed"
              value="128"
              color="text-cyan-400"
              icon={
                <svg
                  className="h-full w-full"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              }
            />
            <StatCard
              title="Threat Vectors"
              value="17"
              color="text-rose-400"
              icon={
                <svg
                  className="h-full w-full"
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
              }
            />
            <StatCard
              title="Core Engine"
              value="Online"
              color="text-emerald-400"
              icon={
                <svg
                  className="h-full w-full"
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
              }
            />
            <StatCard
              title="Database Node"
              value="Connected"
              color="text-amber-400"
              icon={
                <svg
                  className="h-full w-full"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 7v10c0 2.21 3.582 4 8 4s8-1.89 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.89 8-4M4 7c0-2.21 3.582-4 8-4s8 1.89 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.89-8-4"
                  />
                </svg>
              }
            />
          </div>

          <div className="space-y-6 w-full max-w-full">
            <ScanForm setResult={setResult} />

            <div className="w-full max-w-full">
              {result ? (
                <ResultCard result={result} />
              ) : (
                <div className="group relative flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-slate-800 bg-slate-900/10 transition-all duration-300 hover:border-slate-800 min-h-[220px]">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-850 text-slate-500 mb-3 group-hover:scale-105 group-hover:text-cyan-500/80 group-hover:border-cyan-500/20 transition-all duration-300 shadow-xl">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                    Awaiting Target Diagnostics
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                    Initialize a target vector above. Live vulnerability mapping
                    information will compile directly inside this pipeline
                    terminal.
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
