export default function ActivityLog() {
  const logs = [
    {
      text: "User Admin authenticated successfully from IP 192.168.1.105",
      type: "auth",
      time: "Just now",
    },
    {
      text: "Triggered systemic vulnerability diagnostic array on targeted cluster",
      type: "scan",
      time: "12m ago",
    },
    {
      text: "Compiled cryptographically signed security telemetry report (PDF)",
      type: "report",
      time: "1h ago",
    },
    {
      text: "Established synchronous connection handshake with OpenVAS external node",
      type: "system",
      time: "2h ago",
    },
  ];

  const getLogBadge = (type) => {
    switch (type) {
      case "auth":
        return {
          bg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
          icon: (
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          ),
        };
      case "scan":
        return {
          bg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
          icon: (
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          ),
        };
      case "report":
        return {
          bg: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400",
          icon: (
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          ),
        };
      default:
        return {
          bg: "bg-slate-800 border-slate-700 text-slate-400",
          icon: (
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 12a1 1 0 102 0 1 1 0 00-2 0zm0 7a1 1 0 102 0 1 1 0 00-2 0zm0-14a1 1 0 102 0 1 1 0 00-2 0z"
              />
            </svg>
          ),
        };
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/40 to-slate-950/40 backdrop-blur-xl p-6 shadow-2xl mt-8">
      <div className="flex items-center justify-between border-b border-slate-800/60 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
          <h2 className="text-lg font-bold tracking-tight text-slate-200">
            Real-time Terminal Stream
          </h2>
        </div>
        <span className="text-[10px] font-mono tracking-widest text-slate-500 bg-slate-950/80 border border-slate-800/60 px-2 py-1 rounded uppercase">
          Live Feed
        </span>
      </div>

      <div className="relative border-l border-slate-800/80 ml-3.5 pl-6 space-y-5">
        {logs.map((log, index) => {
          const badge = getLogBadge(log.type);
          return (
            <div key={index} className="relative group">
              <div
                className={`absolute -left-[39px] top-0.5 p-1.5 rounded-lg border bg-slate-950 transition-transform group-hover:scale-105 duration-200 ${badge.bg}`}
              >
                {badge.icon}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 p-3.5 rounded-xl border border-slate-900 bg-slate-950/30 group-hover:bg-slate-900/20 group-hover:border-slate-800/60 transition-all duration-200">
                <p className="text-xs font-medium text-slate-300 group-hover:text-slate-100 tracking-wide leading-relaxed">
                  {log.text}
                </p>
                <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap shrink-0 sm:pl-4">
                  {log.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
