import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block mb-4 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs tracking-widest uppercase px-3 py-1">
      {children}
    </span>
  );
}

export function CtaRow({ secondaryHref, secondaryLabel, align = 'center' }: { secondaryHref?: string; secondaryLabel?: string; align?: 'center' | 'left' }) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 mt-10 ${align === 'center' ? 'justify-center items-center' : 'items-start'}`}>
      <a href="#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 hover:glow-accent-sm transition-all duration-300">
        Book a Strategy Call →
      </a>
      {secondaryHref && (
        <a href={secondaryHref} className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all duration-300 inline-flex items-center gap-2">
          {secondaryLabel} <ArrowRight className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}

export function ShotFrame({ src, alt, w, h, label, sizes, priority = false }: { src: string; alt: string; w: number; h: number; label?: string; sizes: string; priority?: boolean }) {
  return (
    <figure className="rounded-xl overflow-hidden border border-primary/20 bg-[#0d0d14] shadow-2xl">
      {label && (
        <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 bg-white/[0.03]">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 flex-1 truncate text-[11px] text-muted-foreground">{label}</span>
        </div>
      )}
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} className="w-full h-auto block" />
    </figure>
  );
}

type BestForGroup = { label: string; items: string[] };

export function BestFor({ title = 'Who this is for', subtitle, groups, replaces, replacesTitle = 'What it replaces' }: { title?: string; subtitle?: string; groups: BestForGroup[]; replaces: string[]; replacesTitle?: string }) {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="glass-card rounded-2xl p-7 border border-primary/20">
        <p className="text-xs uppercase tracking-widest text-primary mb-2">Best for</p>
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        {subtitle && <p className="text-sm text-muted-foreground leading-[1.7] mb-5">{subtitle}</p>}
        <div className="space-y-5">
          {groups.map((g) => (
            <div key={g.label}>
              <p className="text-xs font-semibold text-white/80 uppercase tracking-wide mb-2">{g.label}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="text-xs rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl p-7 border border-primary/40 bg-primary/5">
        <p className="text-xs uppercase tracking-widest text-primary mb-2">Replaces</p>
        <h3 className="text-2xl font-bold text-white mb-5">{replacesTitle}</h3>
        <ul className="space-y-3">
          {replaces.map((r) => (
            <li key={r} className="flex items-start gap-3 text-sm text-foreground/90 leading-[1.6]">
              <span className="mt-1 w-4 h-4 rounded-full border border-primary/50 flex items-center justify-center flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              </span>
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
