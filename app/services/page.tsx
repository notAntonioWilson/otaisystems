import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Workflow, Bot, Send, Globe, Layers, Check } from 'lucide-react';
import { Eyebrow } from '@/components/service-ui';

export const metadata: Metadata = {
  title: 'AI Services for Michigan Home Service Contractors',
  description:
    'AI receptionists, backend automation, automated outreach, AI websites, and full stack AI systems for home service contractors in Michigan. Pick the role you need filled and see the AI fix.',
  alternates: { canonical: '/services' },
  keywords: ['AI services for contractors', 'AI automation services Michigan', 'AI receptionist for contractors', 'backend automation for contractors', 'contractor lead generation automation', 'AI website for contractors'],
};

const services = [
  { Icon: Bot, title: 'AI Agents', replaces: 'Replaces: receptionist and front desk', d: 'Voice receptionists, website chat, text, DM, and email agents that answer every lead 24/7 and book the job.', points: ['AI receptionist that books estimates', 'Website chat that converts traffic', 'Text, DM, and email agents'], href: '/services/ai-agents' },
  { Icon: Workflow, title: 'Backend Systems', replaces: 'Replaces: office admin', d: 'Lead intake, job documentation, QuickBooks bookkeeping, hiring, and review systems built around your tools.', points: ['Lead intake and CRM pipeline', 'QuickBooks and document automation', 'Reviews and reactivation'], href: '/services/backend-systems' },
  { Icon: Send, title: 'Automated Outreach', replaces: 'Replaces: sales follow up and appointment setting', d: 'Email, text, calling, and DM outreach that fills your pipeline every day and follows up instantly.', points: ['AI researched cold email', 'Lead scraping and dialer', 'Text and DM follow up'], href: '/services/automated-outreach' },
  { Icon: Globe, title: 'AI Websites', replaces: 'Replaces: web designer and SEO agency', d: 'Websites built to rank in your service area and turn visitors into quote requests, with every lead automated.', points: ['SEO, AEO, and GEO built in', 'Quote forms that convert', 'Lead automation from day one'], href: '/services/ai-websites' },
  { Icon: Layers, title: 'Multi-Service', replaces: 'Replaces: a pile of disconnected vendors', d: 'Every layer stacked into one system, from first call to estimate to finished job, including the AI estimator and AI project manager.', points: ['AI estimator and AI project manager', 'One connected pipeline', 'Stacked in the right order'], href: '/services/multi-service' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-10 px-6 lg:px-8">
        <div className="container mx-auto text-center max-w-3xl">
          <Eyebrow>Services · AI for the Trades</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-5">
            <span className="text-white">Everything in AI.</span><br />
            <span className="gradient-text text-glow">Built for home service contractors.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-[1.7]">Pick the seat you need filled. Each service replaces work you would otherwise hire for, and they all connect into one system as you grow.</p>
        </div>
      </section>
      <section className="pb-16 px-6 lg:px-8">
        <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(({ Icon, title, replaces, d, points, href }) => (
            <Link key={title} href={href} className="group glass-card rounded-2xl p-7 flex flex-col hover:border-primary/50 transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center mb-4"><Icon className="w-6 h-6 text-primary" /></div>
              <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
              <p className="text-xs uppercase tracking-widest text-primary mb-3">{replaces}</p>
              <p className="text-sm text-muted-foreground leading-[1.7] mb-4">{d}</p>
              <ul className="space-y-1.5 mb-5 flex-grow">
                {points.map((p) => (<li key={p} className="flex items-center gap-2 text-sm text-white/85"><Check className="w-4 h-4 text-primary flex-shrink-0" />{p}</li>))}
              </ul>
              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">Explore {title} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
          ))}
          <div className="glass-card rounded-2xl p-7 flex flex-col justify-center border border-primary/30">
            <h2 className="text-2xl font-bold text-white mb-3">Not sure where to start?</h2>
            <p className="text-sm text-muted-foreground leading-[1.7] mb-5">Book a free strategy call. We will map your operation and tell you which seat AI should fill first.</p>
            <Link href="/#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-all text-center">Book a Strategy Call →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
