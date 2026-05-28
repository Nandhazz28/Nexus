export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center p-8 mt-6 space-y-4">
      <div className="relative flex items-center justify-center">
        <div className="h-14 w-14 rounded-full border-2 border-slate-900" />

        <div className="absolute top-0 left-0 h-14 w-14 rounded-full border-t-2 border-r-2 border-cyan-400 animate-spin" />

        <div className="absolute top-1 left-1 h-12 w-12 rounded-full border-b-2 border-l-2 border-fuchsia-500/30 animate-spin [animation-direction:reverse] [animation-duration:1s]" />

        <div className="absolute h-2 w-2 rounded-full bg-cyan-400 animate-ping opacity-75" />
      </div>

      <div className="flex flex-col items-center space-y-1 animate-pulse">
        <span className="text-[11px] font-mono tracking-[0.2em] text-cyan-400 uppercase font-semibold">
          Executing Diagnostic
        </span>
        <span className="text-[9px] font-mono text-slate-500">
          Awaiting core pipeline response...
        </span>
      </div>
    </div>
  );
}
