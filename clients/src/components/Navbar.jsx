import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="bg-slate-950/40 backdrop-blur-md border-b border-slate-900 px-6 py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 sticky top-0 z-40 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 shadow-lg">
          <svg
            className="h-5 w-5 animate-pulse"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
            Security Dashboard
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-0.5 tracking-wide uppercase">
            Enterprise Vulnerability Scanner
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 border-t border-slate-900/60 pt-3 sm:pt-0 sm:border-none">
        <div className="flex items-center gap-2 bg-slate-900/40 border border-slate-900/80 px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.6)]" />
          Node: Active
        </div>

        <button
          onClick={logout}
          className="bg-gradient-to-r from-rose-500/10 to-rose-600/10 hover:from-rose-500 hover:to-rose-600 text-rose-400 hover:text-slate-950 border border-rose-500/20 hover:border-transparent font-semibold px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 active:scale-[0.98] shadow-lg shadow-rose-950/10 hover:shadow-rose-500/10"
        >
          Terminate Session
        </button>
      </div>
    </header>
  );
}
