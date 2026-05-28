import PortTable from "./PortTable";
import HeaderTable from "./HeaderTable";
import RiskBadge from "./RiskBadge";

export default function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/50 to-slate-950/50 backdrop-blur-xl p-4 sm:p-6 lg:p-8 shadow-2xl mt-6 antialiased selection:bg-cyan-500/30 selection:text-cyan-200 group">
      <div className="absolute top-0 right-0 -mt-6 -mr-6 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800/60 pb-6 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-wider">
            <span>Session Audit Token</span>
            <span className="text-slate-700">•</span>
            <span className="text-cyan-500/80">Live Telemetry</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mt-1">
            Scan Analysis
          </h2>
        </div>
        <div className="self-start sm:self-center shrink-0">
          <RiskBadge risk={result.risk} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full distribution-grid">
        <div className="p-5 rounded-xl bg-slate-950/40 border border-slate-900 flex flex-col justify-between hover:border-slate-800/80 transition-colors min-w-0">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400">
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
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-slate-200 tracking-wide">
                Target Vector Information
              </h3>
            </div>

            <div className="space-y-3 font-mono text-xs w-full">
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-900 pb-2">
                <span className="text-slate-500 shrink-0">Destination</span>
                <span className="text-slate-200 font-bold tracking-wide select-all text-right break-all max-w-[70%]">
                  {result.target}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-1">
                <span className="text-slate-500 shrink-0">SSL Certificate</span>
                <span
                  className={`font-semibold uppercase tracking-wider text-[11px] px-2 py-0.5 rounded shrink-0 ${
                    result.ssl?.status?.toLowerCase() === "valid"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10"
                      : "bg-rose-500/10 text-rose-400 border border-rose-500/10"
                  }`}
                >
                  {result.ssl?.status || "Unknown"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-950/40 border border-slate-900 hover:border-slate-800/80 transition-colors min-w-0">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-fuchsia-400">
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
                  d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
                />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wide">
              External API Integrations
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { name: "OpenVAS", status: "Connected" },
              { name: "Nessus", status: "Ready State" },
              { name: "Qualys", status: "Ready State" },
            ].map((node, i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-slate-900/60 border border-slate-850 flex flex-col justify-between gap-1.5 min-w-0"
              >
                <span className="text-xs font-semibold text-slate-400 truncate">
                  {node.name}
                </span>
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 truncate">
                  <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span>{node.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 w-full max-w-full overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-1 w-1.5 bg-cyan-400 rounded-full" />
          <h3 className="text-lg font-bold tracking-tight text-slate-200">
            Identified Open Ports
          </h3>
        </div>
        <div className="w-full overflow-x-auto rounded-xl border border-slate-900 bg-slate-950/20">
          <PortTable ports={result.open_ports} />
        </div>
      </div>

      <div className="mt-8 w-full max-w-full overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-1 w-1.5 bg-fuchsia-400 rounded-full" />
          <h3 className="text-lg font-bold tracking-tight text-slate-200">
            Security Transport Headers
          </h3>
        </div>
        <div className="w-full overflow-x-auto rounded-xl border border-slate-900 bg-slate-950/20">
          <HeaderTable headers={result.headers} />
        </div>
      </div>
    </div>
  );
}
