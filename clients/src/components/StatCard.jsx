export default function StatCard({ title, value, color, icon }) {
  const getSubtleStyle = (colorClass) => {
    if (colorClass?.includes("text-red") || colorClass?.includes("text-rose")) {
      return "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_12px_-3px_rgba(244,63,94,0.15)]";
    }
    if (
      colorClass?.includes("text-yellow") ||
      colorClass?.includes("text-amber")
    ) {
      return "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_12px_-3px_rgba(245,158,11,0.15)]";
    }
    if (
      colorClass?.includes("text-green") ||
      colorClass?.includes("text-emerald")
    ) {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_12px_-3px_rgba(16,185,129,0.15)]";
    }
    return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_12px_-3px_rgba(6,182,212,0.15)]";
  };

  const badgeStyle = getSubtleStyle(color);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-900 bg-gradient-to-br from-slate-900/40 to-slate-950/40 backdrop-blur-xl p-6 shadow-xl transition-all duration-300 hover:border-slate-800 hover:scale-[1.01] hover:shadow-2xl group">
      <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-slate-800/10 blur-2xl pointer-events-none group-hover:bg-cyan-500/5 transition-colors duration-300" />
      <div className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-slate-800/60 to-transparent group-hover:via-slate-700/80 transition-colors" />

      <div className="flex justify-between items-start gap-4">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-slate-400 transition-colors">
            {title || "Metric Directive"}
          </p>
          <h1
            className={`text-3xl font-bold tracking-tight font-mono select-all ${color || "text-slate-100"}`}
          >
            {value !== undefined ? value : "00"}
          </h1>
        </div>

        {icon && (
          <div
            className={`p-3 rounded-xl border transition-all duration-300 group-hover:scale-105 shrink-0 ${badgeStyle}`}
          >
            <div className="h-5 w-5 flex items-center justify-center">
              {icon}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="h-0.5 w-3 bg-cyan-500/40 rounded-full" />
        <span className="text-[9px] font-mono tracking-wider text-slate-600 uppercase">
          Live Stream Connected
        </span>
      </div>
    </div>
  );
}
