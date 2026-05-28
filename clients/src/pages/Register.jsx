import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) {
      setError("All identification vectors are required.");
      return;
    }

    try {
      setError("");
      setIsLoading(true);
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Provisioning failed. Identity mismatch or network breakdown.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="absolute top-1/4 right-1/4 translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-fuchsia-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 -translate-x-1/2 translate-y-1/2 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div className="w-full max-w-[420px] bg-gradient-to-b from-slate-900/60 to-slate-950/60 backdrop-blur-xl p-8 sm:p-10 rounded-2xl border border-slate-800/80 shadow-2xl relative group">
        <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent" />

        <div className="mb-8 text-center sm:text-left">
          <div className="inline-flex items-center justify-center p-2.5 rounded-xl bg-slate-900 border border-slate-800 mb-4 text-fuchsia-400 group-hover:border-fuchsia-500/30 transition-colors duration-300 shadow-xl">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="mt-1.5 text-xs text-slate-400">
            Provision a new operational node context on Nexus network.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          {error && (
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium animate-fadeIn">
              <svg
                className="h-4 w-4 shrink-0 mt-0.5"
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
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block pl-0.5">
              Username
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 pointer-events-none">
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
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </span>
              <input
                type="text"
                autoComplete="username"
                placeholder="identity_node"
                value={form.username}
                className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all pl-11 pr-4 py-3 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none"
                onChange={(e) => setForm({ ...form, username: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block pl-0.5">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 pointer-events-none">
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
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"
                  />
                </svg>
              </span>
              <input
                type="email"
                autoComplete="email"
                placeholder="operator@nexus.io"
                value={form.email}
                className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all pl-11 pr-4 py-3 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block pl-0.5">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 pointer-events-none">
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
                    d="M12 15v2m0 -6v.01M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 11V7a4 4 0 018 0v4"
                  />
                </svg>
              </span>
              <input
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={form.password}
                className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all pl-11 pr-4 py-3 rounded-xl text-sm text-slate-100 placeholder-slate-600 outline-none"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-fuchsia-500 to-fuchsia-600 hover:from-fuchsia-400 hover:to-fuchsia-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-fuchsia-500/10 hover:shadow-fuchsia-500/20 active:scale-[0.99] transition-all text-sm flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <svg
                className="animate-spin h-4 w-4 text-slate-950"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              "Initialize Account"
            )}
          </button>

          <div className="pt-2 text-center border-t border-slate-900">
            <Link
              to="/login"
              className="inline-block text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Sign In to Existing Node
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
