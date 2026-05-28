export default function History() {
  const scans = [
    {
      target: "google.com",
      risk: "Low",
      timestamp: "2026-05-28 14:32",
      type: "Quick Port Scan",
      ports: "80, 443",
    },
    {
      target: "scanme.nmap.org",
      risk: "Medium",
      timestamp: "2026-05-28 11:15",
      type: "Full Vulnerability Audit",
      ports: "22, 80, 9929, 31337",
    },
  ];

  const getRiskStyles = (risk) => {
    switch (risk.toLowerCase()) {
      case "high":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_12px_-3px_rgba(244,63,94,0.2)]";
      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_12px_-3px_rgba(245,158,11,0.2)]";
      default:
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_12px_-3px_rgba(16,185,129,0.2)]";
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/40 to-slate-950/40 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800/60 pb-6 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Scan History
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Review and audit historic vulnerability logs and destination
              security profiles.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono bg-slate-950/60 border border-slate-800/80 px-3 py-1.5 rounded-lg self-start sm:self-center">
            Total Records: {scans.length}
          </div>
        </div>

        <div className="overflow-x-auto -mx-6 sm:mx-0">
          <div className="inline-block min-w-full align-middle sm:px-0 px-6">
            <table className="min-w-full divide-y divide-slate-800/60">
              <thead>
                <tr className="text-left text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <th scope="col" className="pb-3.5 pt-2">
                    Target Address
                  </th>
                  <th scope="col" className="hidden md:table-cell pb-3.5 pt-2">
                    Scan Mode
                  </th>
                  <th scope="col" className="hidden sm:table-cell pb-3.5 pt-2">
                    Timestamp
                  </th>
                  <th scope="col" className="pb-3.5 pt-2 text-right">
                    Threat Level
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {scans.map((scan, index) => (
                  <tr
                    key={index}
                    className="group transition-colors duration-200 hover:bg-slate-900/30"
                  >
                    <td className="py-4 pr-3 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-slate-700 text-slate-400 group-hover:text-cyan-400 transition-colors duration-200">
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
                        <div>
                          <p className="font-semibold text-sm text-slate-200 tracking-wide group-hover:text-white transition-colors">
                            {scan.target}
                          </p>
                          <p className="block md:hidden text-xs text-slate-500 mt-0.5">
                            {scan.type}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="hidden md:table-cell py-4 px-3 whitespace-nowrap">
                      <div className="text-sm text-slate-300 font-medium">
                        {scan.type}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 font-mono">
                        Ports: {scan.ports}
                      </div>
                    </td>

                    <td className="hidden sm:table-cell py-4 px-3 whitespace-nowrap text-sm text-slate-400 font-mono">
                      {scan.timestamp}
                    </td>

                    <td className="py-4 pl-3 whitespace-nowrap text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border uppercase tracking-wider ${getRiskStyles(scan.risk)}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
                        {scan.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
