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
