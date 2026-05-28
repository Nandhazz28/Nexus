export default function HeaderTable({ headers }) {
  if (!headers || Object.keys(headers).length === 0) {
    return (
      <div className="text-center p-6 rounded-xl border border-dashed border-slate-800 bg-slate-950/20 text-xs text-slate-500 font-mono">
        No protocol header fields returned in response packet.
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-850 bg-slate-950/40 backdrop-blur-md shadow-xl mt-4">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-900 font-mono text-xs">
          <thead>
            <tr className="bg-slate-900/60 text-slate-400 text-left tracking-wider uppercase font-semibold">
              <th scope="col" className="px-4 py-3 border-b border-slate-900">
                Header Key
              </th>
              <th scope="col" className="px-4 py-3 border-b border-slate-900">
                Value Field
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900/40">
            {Object.entries(headers).map(([key, value], index) => (
              <tr
                key={index}
                className="group transition-colors duration-150 hover:bg-slate-900/30"
              >
                <td className="px-4 py-3 whitespace-nowrap font-bold text-cyan-400 group-hover:text-cyan-300 selection:bg-cyan-500/20 selection:text-cyan-100 max-w-[200px] truncate">
                  {key}
                </td>
                <td className="px-4 py-3 text-slate-300 group-hover:text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-100 break-all select-all whitespace-pre-wrap">
                  {typeof value === "object"
                    ? JSON.stringify(value)
                    : String(value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
