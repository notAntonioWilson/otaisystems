'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';
import {
  ArrowRight, Check, X, PhoneCall, Workflow, Send, Calculator, ClipboardCheck, Globe,
  PhoneMissed, Clock, FileText, Users, Bot, Layers,
} from 'lucide-react';
import { VideoCard } from '@/components/video-card';
import { DripButton } from '@/components/drip-button';
import { PricingCard } from '@/components/pricing-card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { RadarSweep } from '@/components/radar-sweep';
import { WorkflowBuild } from '@/components/workflow-build';
import { EnergyTransfer } from '@/components/energy-transfer';
import { GrowthChart } from '@/components/growth-chart';
import { CalWidget } from '@/components/cal-widget';
import { TestimonialVideo } from '@/components/testimonial-video';
import Link from 'next/link';
import Image from 'next/image';

const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' } }),
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block mb-4 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
      {children}
    </span>
  );
}

function SectionHead({ eyebrow, title, sub, center = true }: { eyebrow: string; title: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={`${center ? 'text-center mx-auto' : ''} max-w-3xl mb-10`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1] mb-4">{title}</h2>
      {sub && <p className="text-muted-foreground text-lg leading-[1.7]">{sub}</p>}
    </div>
  );
}

const clients = [
  { name: 'Next Level Carpentry', img: '/images/nextlevel-logo.png', label: 'Trim Carpentry', scale: 1.12 },
  { name: 'Are You Washed', img: '/images/logos/are-you-washed.png', label: 'Pressure Washing', scale: 1.1 },
  { name: 'Woolfman Lawn', img: '/images/logos/woolfman-lawn.png', label: 'Lawn Care', scale: 1.1 },
  { name: 'Elite Paint', img: '/images/elite-paint-logo.jpg', label: 'Home Renovations', scale: 1.08 },
  { name: 'Direct Staff', img: '/images/logos/direct-staff.png', label: 'Engineering Staffing', scale: 1.45 },
  { name: 'Premier Sea Moss', img: '/images/premier-seamoss-logo.png', label: 'E-Commerce', scale: 1.04 },
  { name: 'Jennifer Zardus', img: '/images/logos/jennifer-zardus.png', label: 'Real Estate', scale: 1.1 },
];

const roles = [
  { Icon: PhoneCall, seat: 'Receptionist', hire: 'a receptionist', fix: 'AI Receptionist', d: 'Answers every call 24/7, qualifies the job, and books the estimate on your calendar. No voicemail, no missed jobs.', proof: 'Live for HVAC, plumbing, and service companies', href: '/services/ai-agents#voice' },
  { Icon: Workflow, seat: 'Office admin', hire: 'an office admin', fix: 'Backend Systems', d: 'Leads routed, documents filed, QuickBooks updated, and reviews requested without anyone touching a keyboard.', proof: 'Every Direct Staff website lead routed automatically', href: '/services/backend-systems' },
  { Icon: Send, seat: 'Sales and follow up', hire: 'a sales rep', fix: 'Automated Outreach', d: 'Email, text, calling, and DM systems that follow up instantly and keep your pipeline full every single day.', proof: '$57,000 in pipeline from one email campaign', href: '/services/automated-outreach' },
  { Icon: Calculator, seat: 'Estimator', hire: 'an estimator', fix: 'AI Estimator', d: 'Homeowners enter the project details and get a quote built on your pricing in minutes, ready to approve online.', proof: 'Quotes out in minutes, not days', href: '/services/multi-service#estimator' },
  { Icon: ClipboardCheck, seat: 'Project coordinator', hire: 'a project coordinator', fix: 'AI Project Manager', d: 'Crew informed, schedule confirmed, and the homeowner updated at every step. Your phone stops ringing with "when are you coming?"', proof: 'Job complete triggers the review request', href: '/services/multi-service#project-manager' },
  { Icon: Globe, seat: 'Marketing', hire: 'a marketing person', fix: 'AI Website and SEO', d: 'A site built to rank in your service area and turn traffic into quote requests, with every lead logged automatically.', proof: '$125,000+ from Next Level website and campaign leads', href: '/services/ai-websites' },
];

const leaks = [
  { Icon: PhoneMissed, t: 'Missed calls', d: 'You are on a job. The phone rings. That homeowner hires whoever picks up first.' },
  { Icon: Clock, t: 'Slow follow up', d: 'A lead comes in at 9pm. Nobody answers until tomorrow. They already booked someone else.' },
  { Icon: FileText, t: 'Estimates at night', d: 'Quotes, invoices, and paperwork eat the hours you should spend selling or running crews.' },
  { Icon: Users, t: 'Payroll creep', d: 'Every new seat adds salary, training, and turnover, and the same problems come back bigger.' },
];

const processSteps = [
  { title: 'Map your operation', description: 'We walk through how calls, leads, estimates, and jobs move through your business and find where the money and hours leak.', anim: <RadarSweep /> },
  { title: 'Build your AI system', description: 'We design and build the system around the tools you already use, starting with the seat that costs you the most.', anim: <WorkflowBuild /> },
  { title: 'Plug it into your business', description: 'It goes live inside your phones, CRM, calendar, and inbox. Tested on real scenarios, with alerts for anything that needs a human.', anim: <EnergyTransfer /> },
  { title: 'Optimize and stack', description: 'We watch the numbers, improve the system, and stack the next layer when your data says it is time.', anim: <GrowthChart /> },
];

const demos = [
  { title: 'Builders and Contractors Doc Storage', id: 'xbJbe_r4G-Y', niche: 'Contractors' },
  { title: 'AI Phone Agent', id: 'Nbmwqsaa6RU', niche: 'Voice Agent' },
  { title: 'Lead Reactivation', id: 'Hi_90-Qh6Yo', niche: 'Reactivation' },
];

const faqs = [
  { q: 'What does an AI automation agency do for a contractor?', a: 'We build AI systems that handle the work your office does by hand: answering calls, following up with leads, booking estimates, filing documents, updating QuickBooks, and asking for reviews. Each system is custom built around the tools you already use, so your team keeps working the way they do now, just with the busywork gone.' },
  { q: 'Will AI replace my office staff?', a: 'It replaces tasks, not good people. Most contractors we work with use AI to stop hiring for repetitive seats like answering phones and chasing follow ups, and move their best people to the work that actually needs a human, like selling jobs and managing crews.' },
  { q: 'How much does AI automation cost for a home service business?', a: 'Every build is scoped to your business. A single system, like an AI receptionist, is a focused project. A full stack is priced by the number of systems and integrations. Projects are 50% to start and 50% on launch, with an optional monthly retainer for ongoing optimization. You get the number on the strategy call before anything is built.' },
  { q: 'Is this a fit for my company?', a: 'We work best with home service contractors doing roughly $2M to $10M a year who are busy enough that calls, follow up, and admin are falling through the cracks. If you are still searching for your first steady stream of leads, start with an AI website and outreach before automating the back office.' },
  { q: 'Do I need to change my CRM or software?', a: 'No. We build around QuickBooks, Google Workspace, your CRM, your field service app, and your calendar. If a tool is holding you back we will tell you, but we never force a switch.' },
  { q: 'How long does it take to go live?', a: 'A single system like an AI receptionist or a follow up automation typically goes live in a few weeks. Larger stacks are built in stages so you start getting results from the first layer while the next one is built.' },
  { q: 'Do you only work with Michigan contractors?', a: 'We are based in Michigan and most of our clients are here, from Metro Detroit to Grand Rapids, but every system is remote first. We work with home service contractors anywhere in the United States.' },
];

export default function Home() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) setTimeout(() => scrollToSection(hash), 100);
  }, []);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  const BookBtn = ({ label = 'Book a Strategy Call →', className = '' }: { label?: string; className?: string }) => (
    <button onClick={() => scrollToSection('book')} className={`px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 hover:glow-accent-sm transition-all ${className}`}>
      {label}
    </button>
  );

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="relative pt-28 pb-12 px-6 lg:px-8 overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
              <motion.div variants={fadeUp} custom={0}><Eyebrow>AI Automation for Michigan Home Service Contractors</Eyebrow></motion.div>
              <motion.h1 variants={fadeUp} custom={1} className="font-bold mb-5 leading-[1.05] text-4xl md:text-5xl lg:text-[3.4rem]">
                <span className="text-white">Stop hiring for jobs</span><br />
                <span className="gradient-text text-glow">AI does better.</span>
              </motion.h1>
              <motion.p variants={fadeUp} custom={2} className="text-lg text-muted-foreground mb-6 leading-[1.7] max-w-xl">
                OTAI Systems builds AI receptionists, backend automation, and outreach systems for home service contractors doing <span className="text-white font-semibold">$2M to $10M a year</span>. We fill the seats that slow you down so you grow without growing payroll.
              </motion.p>
              <motion.ul variants={fadeUp} custom={3} className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-7 max-w-xl">
                {['Every call answered 24/7', 'Every lead followed up instantly', 'Estimates and paperwork automated', 'Built around the tools you use'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-white/85"><Check className="w-4 h-4 text-primary flex-shrink-0" />{t}</li>
                ))}
              </motion.ul>
              <motion.div variants={fadeUp} custom={4} className="flex flex-col sm:flex-row gap-3">
                <DripButton onClick={() => scrollToSection('book')}>Book a Strategy Call</DripButton>
                <button onClick={() => scrollToSection('roles')} className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all">
                  See What AI Replaces →
                </button>
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
              <div className="glass-card rounded-2xl p-2 border border-primary/25">
                <div className="relative w-full overflow-hidden rounded-xl bg-black" style={{ aspectRatio: '16/9' }}>
                  <video className="absolute inset-0 h-full w-full object-cover" src="/videos/hero.mp4" poster="/videos/hero-poster.webp" controls playsInline preload="metadata" aria-label="Angelo Peruzzi, Direct Staff Inc., on working with OTAI Systems" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stat bar */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { v: '150+', l: 'Automations built' },
              { v: '100+', l: 'AI agents built' },
              { v: '$125K+', l: 'Next Level revenue from website and campaign leads' },
              { v: '$57K', l: 'Pipeline from one outreach campaign' },
            ].map((s) => (
              <div key={s.l} className="glass-card rounded-xl px-5 py-4">
                <p className="text-2xl md:text-3xl font-bold gradient-text">{s.v}</p>
                <p className="text-xs text-muted-foreground leading-snug mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="py-8 px-6 border-y border-primary/10 bg-black/20">
        <div className="container mx-auto">
          <p className="text-center text-[11px] text-muted-foreground tracking-widest uppercase mb-6">Businesses that trust OTAI</p>
          <div className="grid grid-cols-4 md:grid-cols-7 gap-x-3 gap-y-6 max-w-5xl mx-auto">
            {clients.map((c) => (
              <div key={c.name} className="flex flex-col items-center text-center gap-2">
                <div className="w-14 h-14 sm:w-[72px] sm:h-[72px] flex-shrink-0 rounded-full overflow-hidden ring-2 ring-primary/30 bg-white">
                  <Image src={c.img} alt={`${c.name} logo`} width={72} height={72} sizes="72px" className="object-cover w-full h-full" style={{ transform: `scale(${c.scale})` }} />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-white/85 leading-tight">{c.name}</p>
                  <p className="text-[11px] text-muted-foreground">{c.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE HARD TRUTH */}
      <section id="problem" className="py-16 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-2">
              <Eyebrow>The Hard Truth</Eyebrow>
              <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1] mb-5">Hiring is the slowest way to grow.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                Every contractor between $2M and $10M hits the same wall. More jobs means more calls, more quotes, and more paperwork, so you hire. Payroll goes up, margins go down, and the same gaps come back with a bigger team.
              </p>
              <p className="text-white font-semibold leading-[1.7]">
                The contractors pulling ahead are not hiring their way out. They are automating the seats that never needed a person.
              </p>
            </div>
            <div className="lg:col-span-3 grid grid-cols-2 gap-3 sm:gap-4">
              {leaks.map(({ Icon, t, d }) => (
                <div key={t} className="glass-card rounded-2xl p-4 sm:p-6">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3 sm:mb-4"><Icon className="w-5 h-5 text-primary" /></div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">{t}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-[1.6] sm:leading-[1.7]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="py-16 px-6 lg:px-8 bg-black/20 border-y border-primary/10">
        <div className="container mx-auto">
          <SectionHead eyebrow="Who This Is For" title={<>Built for contractors doing <span className="gradient-text">$2M to $10M</span> a year.</>} sub="Roofers, HVAC, plumbers, electricians, painters, remodelers, builders, landscapers, and every trade in between." />
          <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            <div className="glass-card rounded-2xl p-7 border border-primary/30">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">You are a fit if</p>
              <ul className="space-y-3">
                {['You are booked, but the office is drowning', 'Calls go to voicemail while you are on jobs', 'Leads sit for hours before anyone follows up', 'You are about to hire for a seat a system could run', 'You want to scale without scaling payroll'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-white/90"><Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Not a fit if</p>
              <ul className="space-y-3">
                {['You want a cheap chatbot slapped on your site', 'You are not willing to change how leads are handled', 'You have no steady flow of work yet', 'You want a template instead of a system built for you'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-muted-foreground"><X className="w-5 h-5 text-muted-foreground/70 flex-shrink-0 mt-0.5" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ROLES -> AI FIX */}
      <section id="roles" className="py-16 px-6 lg:px-8 scroll-mt-20">
        <div className="container mx-auto">
          <SectionHead eyebrow="The Seat You Need Filled" title="Pick the role. Here is the AI fix." sub="Every system replaces work a person would otherwise be hired to do, and it never calls in sick, quits, or misses a lead." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map(({ Icon, seat, hire, fix, d, proof, href }) => (
              <Link key={seat} href={href} className="group glass-card rounded-2xl p-6 flex flex-col hover:border-primary/50 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center"><Icon className="w-5 h-5 text-primary" /></div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground line-through decoration-primary/70">Hire {hire}</p>
                    <p className="text-lg font-bold text-white leading-tight">{fix}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-[1.7] mb-4 flex-grow">{d}</p>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <span className="text-xs text-white/80">{proof}</span>
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 glass-card rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-5 border border-primary/30">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0"><Layers className="w-6 h-6 text-primary" /></div>
              <div>
                <p className="text-lg font-bold text-white">Need more than one seat filled?</p>
                <p className="text-sm text-muted-foreground">Stack them into one connected system, from first call to finished job.</p>
              </div>
            </div>
            <Link href="/services/multi-service" className="px-6 py-3 rounded-lg border border-primary/40 text-sm font-semibold text-white hover:bg-primary/10 transition-all whitespace-nowrap">See the Full Stack →</Link>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section id="proof" className="py-16 px-6 lg:px-8 bg-black/20 border-y border-primary/10">
        <div className="container mx-auto">
          <SectionHead eyebrow="Proof, Not Promises" title="Real systems. Real numbers." sub="Screenshots straight from client dashboards and the systems we run every day." />
          <div className="grid lg:grid-cols-3 gap-4 mb-4">
            <figure className="glass-card rounded-2xl p-3 lg:col-span-2">
              <Image src="/images/proof/systems/nlc-dashboard.webp" alt="Next Level Carpentry results dashboard showing $125,000 plus in revenue from website and campaign leads, 40 plus leads, and 15 plus hire requests" width={905} height={423} sizes="(max-width: 1024px) 100vw, 760px" className="w-full h-auto rounded-xl" />
              <figcaption className="px-1 pt-3 text-sm text-white/85"><span className="font-semibold text-white">Next Level Carpentry:</span> $125,000+ from website and campaign leads, 40+ leads, 15+ hire requests.</figcaption>
            </figure>
            <figure className="glass-card rounded-2xl p-3">
              <Image src="/images/proof/systems/nlc-quote-request.webp" alt="Automated new quote request notification for Next Level Carpentry" width={832} height={344} sizes="(max-width: 1024px) 100vw, 380px" className="w-full h-auto rounded-xl" />
              <figcaption className="px-1 pt-3 text-sm text-white/85">Quote requests logged and sent to the owner automatically.</figcaption>
              <Image src="/images/proof/systems/nlc-search-console.webp" alt="Google Search Console for Next Level Carpentry showing 255 clicks, 3.51K impressions, and 7.3% click through rate" width={928} height={329} sizes="(max-width: 1024px) 100vw, 380px" className="w-full h-auto rounded-xl mt-3" />
              <figcaption className="px-1 pt-3 text-sm text-white/85">7.3% click through rate from Google search.</figcaption>
            </figure>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <figure className="glass-card rounded-2xl p-3">
              <Image src="/images/proof/systems/instantly-57k.webp" alt="Instantly email outreach campaign with 4,726 sequences started, 87% open rate, and 25 opportunities worth $57,000" width={1280} height={546} sizes="(max-width: 768px) 100vw, 600px" className="w-full h-auto rounded-xl" />
              <figcaption className="px-1 pt-3 text-sm text-white/85"><span className="font-semibold text-white">Automated outreach:</span> 87% open rate, 25 opportunities, $57,000 in pipeline.</figcaption>
            </figure>
            <figure className="glass-card rounded-2xl p-3">
              <Image src="/images/proof/systems/direct-staff-leads.webp" alt="Direct Staff website leads routed and emailed automatically, details redacted" width={532} height={657} sizes="(max-width: 768px) 100vw, 600px" className="w-full h-auto max-h-[300px] object-cover object-top rounded-xl" />
              <figcaption className="px-1 pt-3 text-sm text-white/85"><span className="font-semibold text-white">Direct Staff:</span> every website lead sorted and sent to the right inbox automatically.</figcaption>
            </figure>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-2">Hear it from them.</h3>
            <p className="text-center text-muted-foreground mb-8">No scripts. Just clients talking about working with OTAI.</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              <TestimonialVideo src="/videos/testimonial-next-level-carpentry.mp4" poster="/videos/testimonial-next-level-carpentry-poster.webp" name="Joshua Fairchild" company="Next Level Carpentry" />
              <TestimonialVideo src="/videos/testimonial-direct-staff.mp4" poster="/videos/testimonial-direct-staff-poster.webp" name="Angelo Peruzzi" company="Direct Staff Inc." />
              <TestimonialVideo src="/videos/testimonial-next-level-carpentry-2.mp4" poster="/videos/testimonial-next-level-carpentry-2-poster.webp" name="Joshua Fairchild" company="Next Level Carpentry" />
              <TestimonialVideo src="/videos/testimonial-direct-staff-2.mp4" poster="/videos/testimonial-direct-staff-2-poster.webp" name="Angelo Peruzzi" company="Direct Staff Inc." />
            </div>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <BookBtn />
            <Link href="/testimonials" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all inline-flex items-center justify-center gap-2">See All Testimonials <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <SectionHead eyebrow="How It Works" title="From missed calls to a business that runs itself." sub="Four steps. Built around your operation, not a template." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
            {processSteps.map((step, i) => (
              <div key={step.title} className="glass-card rounded-2xl p-6 flex flex-col">
                <p className="text-xs font-semibold text-primary mb-1.5 tracking-widest uppercase">Step {i + 1}</p>
                <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-[1.6]">{step.description}</p>
                <div className="mt-4 min-h-[180px] flex items-center justify-center">
                  <div className="w-full scale-90">{step.anim}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMOS */}
      <section id="demos" className="py-16 px-6 lg:px-8 bg-black/20 border-y border-primary/10">
        <div className="container mx-auto">
          <SectionHead eyebrow="Live Demos" title="Watch the systems run." sub="Real builds, recorded inside the actual workflows." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {demos.map((v, i) => (
              <div key={v.id} className="glass-card rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-white">{v.title}</p>
                  <span className="text-[11px] bg-primary/10 text-primary border border-primary/20 rounded-full px-2.5 py-0.5">{v.niche}</span>
                </div>
                <VideoCard poster="" src={v.id} alt={v.title} videoId={`demo-${i}`} isYouTube={true} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-16 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden w-full max-w-md mx-auto h-[440px]">
              <Image src="/images/antonio-standing.jpg" alt="Antonio Wilson, founder of OTAI Systems, a Michigan AI automation agency" fill sizes="(max-width: 1024px) 100vw, 448px" className="object-cover" style={{ objectPosition: '55% 2%' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-bold text-lg">Antonio Wilson</p>
                <p className="text-primary text-sm">Founder and CEO, OTAI Systems, Michigan</p>
              </div>
            </div>
            <div className="lg:col-span-3">
              <Eyebrow>Who Builds This</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">Built in Michigan by someone who works like it matters.</h2>
              <div className="space-y-4 text-muted-foreground leading-[1.8]">
                <p>I work 16-hour days because I chose this, and I am not stopping until OTAI is the biggest AI company in the world.</p>
                <p>I understand both sides: how to grow a home service business and how to automate it. My philosophy is simple: <span className="text-white font-semibold">the easiest way to make money is to make the other person money first.</span> Your growth is the only metric I care about.</p>
                <p>Honest when it is uncomfortable. Direct about what will and will not work. I do not build systems to impress. I build them to perform.</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm">
                <div className="glass-card rounded-xl px-4 py-3"><p className="text-2xl font-bold gradient-text">4+ yrs</p><p className="text-xs text-muted-foreground">In marketing</p></div>
                <div className="glass-card rounded-xl px-4 py-3"><p className="text-2xl font-bold gradient-text">2+ yrs</p><p className="text-xs text-muted-foreground">Building AI</p></div>
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <BookBtn label="Talk to Antonio →" />
                <Link href="/about" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all inline-flex items-center justify-center gap-2">More about Antonio <ArrowRight className="w-4 h-4" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section id="pricing" className="py-16 px-6 lg:px-8 bg-black/20 border-y border-primary/10 scroll-mt-20">
        <div className="container mx-auto">
          <SectionHead eyebrow="How We Work Together" title="Start with one seat. Scale to the full stack." sub="Every build is custom. These are the three ways contractors start, not a price list. 50% to start, 50% on launch." />
          <div className="grid md:grid-cols-3 gap-5 max-w-6xl mx-auto">
            <PricingCard tier="starter" label="Starter" title="One Seat" description="One AI system built around your biggest bottleneck, like the phones or the follow up." features={['One AI agent or automation', 'Built on your existing tools', 'Live in weeks, not months', 'Direct access to Antonio', 'Launch support included']} />
            <PricingCard tier="professional" label="Professional" title="Front Office" popular description="Phones, follow up, and back office running together as one system." features={['AI receptionist plus follow up plus backend', 'Connected to your CRM and calendar', 'Results dashboard', 'Monthly optimization', 'Priority support']} />
            <PricingCard tier="enterprise" label="Enterprise" title="Full Stack" description="The whole operation, from first call to estimate to finished job." features={['Every system stacked and connected', 'AI estimator and AI project manager', 'Outreach, website, and SEO', 'Strategic consulting with Antonio', 'Dedicated build team']} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 px-6 lg:px-8">
        <div className="container mx-auto">
          <SectionHead eyebrow="FAQ" title="Questions contractors ask us." />
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border border-border rounded-lg px-6 bg-card/50 backdrop-blur-sm">
                  <AccordionTrigger className="text-left hover:text-primary">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-[1.7]">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="py-16 px-6 lg:px-8 relative overflow-hidden border-t border-primary/10">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-10">
            <Bot className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-[1.1]">Find the seat AI should fill first.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-[1.7]">Book a free strategy call with Antonio. We will map your operation and show you exactly which system would give you the most time and money back first.</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="bg-card/80 border border-primary/30 rounded-2xl p-6 glow-accent-sm">
              <CalWidget height="650px" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
