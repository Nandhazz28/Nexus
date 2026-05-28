export default function RiskBadge({ risk }) {
  const currentRisk = risk || "Low";

  const getRiskStyles = (level) => {
    switch (level.toLowerCase()) {
      case "high":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_12px_-3px_rgba(244,63,94,0.2)]";
      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_12px_-3px_rgba(245,158,11,0.2)]";
      default:
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_12px_-3px_rgba(16,185,129,0.2)]";
    }
  };

  return (
    <div
      className={`inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border select-none transition-all duration-300 ${getRiskStyles(currentRisk)}`}
    >
      <span className="relative flex h-2 w-2 mr-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-40"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
      </span>
      <span className="font-mono">{currentRisk} Severity</span>
    </div>
  );
}
