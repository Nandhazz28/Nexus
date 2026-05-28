export default function PortTable({ ports }) {
  if (!ports || ports.length === 0) {
    return (
      <div className="text-center p-8 rounded-2xl border border-dashed border-slate-800 bg-slate-950/20 text-xs text-slate-500 font-mono">
        No active service listening vectors identified on destination host.
      </div>
    );
  }

  const getStateStyles = (state = "open") => {
    switch (state.toLowerCase()) {
      case "filtered":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "closed":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default:
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-900 bg-slate-950/40 backdrop-blur-md shadow-xl mt-4">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-900">
          <thead>
            <tr className="bg-slate-900/60 text-slate-400 text-xs font-semibold tracking-wider uppercase text-left">
              <th
                scope="col"
                className="px-5 py-3.5 border-b border-slate-900/80"
              >
                Port Endpoint
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 border-b border-slate-900/80"
              >
                Service Handshake
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 border-b border-slate-900/80 text-right"
              >
                Socket State
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900/40 font-mono text-xs">
            {ports.map((port, index) => (
              <tr
                key={index}
                className="group transition-colors duration-150 hover:bg-slate-900/20"
              >
                <td className="px-5 py-4 whitespace-nowrap">
                  <span className="font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {port.port}
                  </span>
                  <span className="text-slate-600 text-[10px] ml-1.5 font-sans lowercase">
                    /{port.protocol || "tcp"}
                  </span>
                </td>

                <td className="px-5 py-4 whitespace-nowrap">
                  <div className="text-slate-200 font-medium tracking-wide group-hover:text-white transition-colors">
                    {port.service || "unknown"}
                  </div>
                  {port.version && (
                    <div className="text-[10px] text-slate-500 mt-0.5 tracking-normal">
                      {port.version}
                    </div>
                  )}
                </td>

                <td className="px-5 py-4 whitespace-nowrap text-right">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded border text-[10px] uppercase font-bold tracking-wider ${getStateStyles(port.state)}`}
                  >
                    <span className="h-1 w-1 rounded-full bg-current mr-1.5 animate-pulse" />
                    {port.state || "Open"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
