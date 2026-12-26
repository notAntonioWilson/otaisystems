const nodes = ['Call comes in', 'AI qualifies', 'CRM updated', 'Job booked'];

export function WorkflowBuild() {
  return (
    <div className="w-full rounded-xl border border-primary/20 bg-black/30 p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] uppercase tracking-widest text-primary">Your system, built</span>
        <span className="flex items-center gap-1.5 text-[11px] text-emerald-400"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live</span>
      </div>
      <div className="relative">
        <div className="absolute left-4 right-4 top-1/2 h-px bg-primary/25 overflow-hidden" aria-hidden="true">
          <span className="wf-pulse absolute top-1/2 -translate-y-1/2 h-1 w-12 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
        <div className="relative grid grid-cols-4 gap-2">
          {nodes.map((n, i) => (
            <div key={n} className="wf-node flex flex-col items-center text-center gap-2" style={{ animationDelay: `${i * 0.9 - 3.6}s` }}>
              <span className="wf-dot w-9 h-9 rounded-lg border border-primary/30 bg-[rgb(32,24,52)] flex items-center justify-center text-xs font-bold text-violet-300" style={{ animationDelay: `${i * 0.9 - 3.6}s` }}>{i + 1}</span>
              <span className="text-[11px] leading-tight text-white/80">{n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
