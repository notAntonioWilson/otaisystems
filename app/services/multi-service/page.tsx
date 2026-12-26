import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Globe, MessagesSquare, Send, PhoneCall, Workflow, Calculator, ClipboardCheck, Star, TrendingUp, Gauge, Layers, ArrowDown } from 'lucide-react';
import { CalWidget } from '@/components/cal-widget';
import { Eyebrow, CtaRow, ShotFrame, BestFor } from '@/components/service-ui';

const SITE_URL = 'https://www.otaisystems.com';

export const metadata: Metadata = {
  title: 'Multi-Service AI Systems for Michigan Contractors',
  description:
    'Stack an AI website, SEO, chat agent, outreach, AI receptionist, backend automation, automated estimating, and AI project management into one system that converts more leads and runs your contracting business.',
  alternates: { canonical: '/services/multi-service' },
  keywords: [
    'AI systems for contractors',
    'full stack marketing and automation for contractors',
    'automated estimating software for contractors',
    'AI estimator for contractors',
    'AI project manager for contractors',
    'AI receptionist for contractors',
    'contractor lead generation and automation',
    'increase conversions for home service business',
    'done for you automation agency Michigan',
  ],
};

const stack = [
  { Icon: Globe, t: 'Website and SEO', d: 'The foundation that ranks and converts', href: '/services/ai-websites' },
  { Icon: MessagesSquare, t: 'Chat agent', d: 'Turns more visitors into leads', href: '/services/ai-agents#chat' },
  { Icon: Send, t: 'Automated outreach', d: 'Adds leads on top of inbound', href: '/services/automated-outreach' },
  { Icon: PhoneCall, t: 'AI receptionist', d: 'Answers every call, collects the lead', href: '/services/ai-agents#voice' },
  { Icon: Workflow, t: 'Backend automation', d: 'Follows up and books the estimate', href: '/services/backend-systems' },
  { Icon: Calculator, t: 'AI estimator', d: 'Quotes the job automatically', href: '#estimator' },
  { Icon: ClipboardCheck, t: 'AI project manager', d: 'Keeps the crew and client in the loop', href: '#project-manager' },
];

const flow = [
  { Icon: PhoneCall, t: 'AI receptionist answers', d: 'Every call picked up 24/7. The agent collects the name, address, project type, and timeline.' },
  { Icon: Workflow, t: 'Backend takes over', d: 'The lead is logged, followed up with by text and email, and booked onto your calendar.' },
  { Icon: Calculator, t: 'Automated estimate', d: 'The homeowner enters the project details and the estimator agent quotes the job using your pricing.' },
  { Icon: Check, t: 'Homeowner approves', d: 'The quote is approved and signed online. No chasing, no waiting on a callback.' },
  { Icon: ClipboardCheck, t: 'AI project manager', d: 'Your crew is informed, the schedule is set, and the client gets updates at every step.' },
  { Icon: Star, t: 'Review and repeat', d: 'Job complete triggers the review request and puts the customer into reactivation.' },
];

export default function MultiServicePage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Multi-Service AI Systems',
    serviceType: 'Stacked AI marketing and automation systems for home service contractors',
    description: metadata.description,
    url: `${SITE_URL}/services/multi-service`,
    provider: { '@type': 'ProfessionalService', name: 'OTAI Systems', url: SITE_URL },
    areaServed: [
      { '@type': 'State', name: 'Michigan' },
      { '@type': 'Country', name: 'United States' },
    ],
    audience: { '@type': 'BusinessAudience', audienceType: 'Home service contractors' },
  };

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* HERO */}
      <section className="relative pt-32 pb-16 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 beam-bg" />
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Eyebrow>Multi-Service · The Full Stack</Eyebrow>
              <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-[1.1]">
                <span className="text-white">One service gets results.</span>
                <br />
                <span className="gradient-text">Stacked services compound them.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-[1.7] max-w-xl">
                A website brings traffic. A chat agent converts it. Outreach adds more leads. An AI receptionist, backend automation, automated estimating, and AI project management turn those leads into booked, finished jobs. Built as one connected system, every layer makes the next one work harder.
              </p>
              <ul className="space-y-2 mb-8">
                {['Every layer feeds the next, so nothing falls through the gaps', 'Higher conversions at every stage, from first visit to signed job', 'Added in the right order, when your numbers say it is time'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-foreground/80"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {t}</li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 hover:glow-accent-sm transition-all text-center">Book a Strategy Call →</a>
                <a href="#case-study" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all text-center">See How Next Level Stacked</a>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-primary/25 glow-accent-sm">
              <div className="flex items-center justify-between mb-5">
                <p className="text-xs uppercase tracking-widest text-primary">The stack</p>
                <span className="flex items-center gap-2 text-xs text-muted-foreground"><Layers className="w-4 h-4 text-primary" /> One connected system</span>
              </div>
              <div className="space-y-2">
                {stack.map(({ Icon, t, d }, i) => (
                  <div key={t} className="ms-layer flex items-center gap-4 rounded-xl border border-white/10 px-4 py-2.5" style={{ animationDelay: `${i * 1 - 7}s` }}>
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-primary" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">{t}</p>
                      <p className="text-xs text-muted-foreground truncate">{d}</p>
                    </div>
                    <span className="text-xs font-bold text-primary/70">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEST FOR */}
      <section className="py-16 px-6 lg:px-8">
        <div className="container mx-auto">
          <BestFor
            title="Contractors ready to scale"
            subtitle="Home service businesses that want one partner building one system, instead of five vendors building five things that never talk to each other."
            groups={[
              { label: 'Business type', items: ['B2C', 'Growing teams', 'Owner-operators ready to step back'] },
              { label: 'Trades', items: ['Carpenters', 'Remodelers', 'Builders', 'Roofers', 'Painters', 'HVAC', 'Plumbers', 'Landscapers', 'Pressure washing'] },
            ]}
            replacesTitle="A pile of disconnected vendors"
            replaces={[
              'A web designer, an SEO agency, and a marketing agency',
              'An answering service or front desk receptionist',
              'Manual estimates written at night after the job',
              'Calling and texting every client with job updates',
              'Software that does not connect to anything else',
            ]}
          />
        </div>
      </section>

      {/* CASE STUDY */}
      <section id="case-study" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Eyebrow>Case Study · Next Level Carpentry</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">How Next Level stacked their way up.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              Next Level Carpentry is a family-run trim carpentry and built-ins company in Rockford, Michigan. They did not start with everything. They started with a foundation, and each new service was added once the last one had done its job.
            </p>
          </div>

          {/* Stage 1 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-10">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Stage 1 · The foundation</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">Website and SEO.</h3>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                It started with a website and SEO. A family-first brand, a 3-step quote form right in the hero, and pages built to rank for the searches homeowners in their area actually make. Every quote request was logged automatically and sent to the team the second it came in.
              </p>
              <Link href="/services/ai-websites" className="text-sm font-semibold text-primary hover:text-primary/80">See AI Websites →</Link>
            </div>
            <ShotFrame src="/images/websites/nlc-hero.jpg" alt="Next Level Carpentry website and SEO built by OTAI Systems with a quote form in the hero" w={1440} h={900} label="nextlvlcarpentry.com" sizes="(max-width: 1024px) 100vw, 600px" />
          </div>

          {/* Milestone */}
          <div className="flex flex-col items-center my-12">
            <ArrowDown className="w-5 h-5 text-primary/60 mb-4" />
            <div className="glass-card rounded-2xl px-8 py-6 border border-primary/30 text-center max-w-xl">
              <p className="text-xs uppercase tracking-widest text-primary mb-2">The trigger</p>
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">300 to 400</p>
              <p className="text-white font-semibold">visitors a month</p>
              <p className="text-sm text-muted-foreground mt-2">Once the site was pulling steady traffic, the next move was converting more of it.</p>
            </div>
            <ArrowDown className="w-5 h-5 text-primary/60 mt-4" />
          </div>

          {/* Stage 2 */}
          <div className="grid lg:grid-cols-5 gap-12 items-center mb-16">
            <div className="lg:col-span-2 lg:order-1 order-2 flex justify-center">
              <div className="w-full max-w-[340px]">
                <ShotFrame src="/images/agents/chat-agent-nlc.png" alt="AI chat agent on the Next Level Carpentry website built on Voiceflow" w={796} h={1346} label="Website chat agent" sizes="340px" />
              </div>
            </div>
            <div className="lg:col-span-3 lg:order-2 order-1">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Stage 2 · Convert the traffic</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">AI chat agent.</h3>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                Traffic only matters if it turns into leads. With 300 to 400 people a month landing on the site, we added an AI chat agent to answer questions on the spot, qualify the project, and capture the lead from visitors who would never have filled out a form. Same traffic, more leads.
              </p>
              <p className="text-sm text-foreground/80 leading-[1.7] border-l-2 border-primary/50 pl-4">
                A chat agent on a site with no traffic does nothing. The website had to come first. That is what stacking means.
              </p>
              <Link href="/services/ai-agents#chat" className="inline-block mt-4 text-sm font-semibold text-primary hover:text-primary/80">See AI Agents →</Link>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Stage 3 · Grow total leads</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">Automated outreach.</h3>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                With a site that converts and a chat agent catching every visitor, the next ceiling was volume. We started outreach to bring in leads that were never going to search on their own. Every outreach lead lands on a website built to convert, gets answered by the chat agent, and flows into the same pipeline.
              </p>
              <Link href="/services/automated-outreach" className="text-sm font-semibold text-primary hover:text-primary/80">See Automated Outreach →</Link>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-primary/20">
              <p className="text-xs uppercase tracking-widest text-primary mb-5">Every source, one pipeline</p>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[{ Icon: Globe, t: 'SEO traffic' }, { Icon: MessagesSquare, t: 'Chat agent' }, { Icon: Send, t: 'Outreach' }].map(({ Icon, t }, i) => (
                  <div key={t} className="ms-src rounded-xl border border-white/10 px-3 py-4 text-center" style={{ animationDelay: `${i * 1.2 - 3.6}s` }}>
                    <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                    <p className="text-xs font-semibold text-white">{t}</p>
                  </div>
                ))}
              </div>
              <div className="relative h-10 mb-4" aria-hidden="true">
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-primary/25 overflow-hidden">
                  <span className="ms-drop absolute left-1/2 -translate-x-1/2 w-1.5 h-4 rounded-full bg-primary" />
                </div>
              </div>
              <div className="rounded-xl border border-primary/40 bg-primary/10 px-4 py-4 text-center">
                <p className="text-sm font-bold text-white">One lead pipeline</p>
                <p className="text-xs text-muted-foreground">Logged, followed up with, and booked</p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <p className="text-xs uppercase tracking-widest text-primary text-center mb-2">The results</p>
            <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">What stacking did for Next Level.</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {[{ v: '$125K+', l: 'Revenue from website and campaign leads' }, { v: '40+', l: 'Leads generated' }, { v: '15+', l: 'Hire requests' }, { v: '7.3%', l: 'Click through rate from Google' }].map((x) => (
                <div key={x.l} className="glass-card rounded-xl px-5 py-4"><p className="text-2xl md:text-3xl font-bold gradient-text">{x.v}</p><p className="text-xs text-muted-foreground leading-snug mt-1">{x.l}</p></div>
              ))}
            </div>
            <div className="grid lg:grid-cols-5 gap-4">
              <div className="lg:col-span-3"><ShotFrame src="/images/proof/systems/nlc-dashboard.webp" alt="Next Level Carpentry results dashboard: $125,000 plus revenue from website and campaign leads, 40 plus leads, 15 plus hire requests" w={905} h={423} label="Next Level · results dashboard" sizes="(max-width: 1024px) 100vw, 720px" /></div>
              <div className="lg:col-span-2 space-y-4">
                <ShotFrame src="/images/proof/systems/nlc-search-console.webp" alt="Google Search Console for Next Level Carpentry: 255 clicks, 3.51K impressions, 7.3% CTR" w={928} h={329} label="Google Search Console" sizes="(max-width: 1024px) 100vw, 480px" />
                <ShotFrame src="/images/proof/systems/nlc-quote-request.webp" alt="Automated quote request notification for Next Level Carpentry" w={832} h={344} label="Automated quote request" sizes="(max-width: 1024px) 100vw, 480px" />
              </div>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-5">
            {[
              { t: 'The website made outreach work', d: 'Outreach sends people somewhere. A site that ranks, looks credible, and converts is what turns that attention into quote requests.' },
              { t: 'Traffic made the chat agent work', d: 'The chat agent was added once there were enough visitors to convert. Each layer was added when the data said it was time.' },
              { t: 'Every layer shared one pipeline', d: 'Website, chat, and outreach leads all land in the same place, so nothing gets lost between tools or vendors.' },
            ].map((c) => (
              <div key={c.t} className="glass-card rounded-2xl p-6">
                <h4 className="text-lg font-bold text-white mb-2">{c.t}</h4>
                <p className="text-sm text-muted-foreground leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
          <CtaRow />
        </div>
      </section>

      {/* FULL STACK FLOW */}
      <section id="full-stack" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>The Full Stack</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">From first ring to finished job, on autopilot.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              Getting the lead is only half of it. Stack an AI receptionist, backend automation, an automated estimator, and an AI project manager, and every lead moves from phone call to signed job to five-star review without you touching it.
            </p>
          </div>
          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-[31px] top-8 bottom-8 w-px bg-primary/20 overflow-hidden" aria-hidden="true">
              <span className="ms-flow absolute left-1/2 -translate-x-1/2 w-1.5 h-12 rounded-full bg-gradient-to-b from-transparent via-primary to-transparent" />
            </div>
            <div className="space-y-4">
              {flow.map(({ Icon, t, d }, i) => (
                <div key={t} className="ms-step relative flex items-start gap-5 rounded-2xl border border-white/10 px-4 py-4" style={{ animationDelay: `${i * 2 - 12}s` }}>
                  <span className="ms-dot bg-[rgb(32,24,52)] text-violet-400 relative z-10 w-8 h-8 mt-0.5 ml-2 rounded-full flex items-center justify-center flex-shrink-0" style={{ animationDelay: `${i * 2 - 12}s` }}><Icon className="w-4 h-4" /></span>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-1">Step {i + 1}</p>
                    <p className="text-lg font-bold text-white">{t}</p>
                    <p className="text-sm text-muted-foreground leading-[1.7]">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <CtaRow />
        </div>
      </section>

      {/* ESTIMATOR + PM */}
      <section className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            <div id="estimator" className="glass-card rounded-2xl p-8 border border-primary/20 scroll-mt-24">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-5"><Calculator className="w-6 h-6 text-primary" /></div>
              <h3 className="text-2xl font-bold text-white mb-3">Automated estimator agent</h3>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                No more writing estimates at the kitchen table at 10pm. The homeowner enters what the estimator needs: project type, measurements, materials, photos. The agent quotes the job automatically using your pricing and rules, and sends a clean, branded estimate the homeowner can approve online.
              </p>
              <ul className="space-y-2">
                {['Built on your pricing, margins, and rules', 'Quotes sent in minutes, not days', 'Online approval and signature', 'Anything unusual flagged for your review first'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                ))}
              </ul>
            </div>
            <div id="project-manager" className="glass-card rounded-2xl p-8 border border-primary/20 scroll-mt-24">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-5"><ClipboardCheck className="w-6 h-6 text-primary" /></div>
              <h3 className="text-2xl font-bold text-white mb-3">AI project manager</h3>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                Once the quote is approved, the AI project manager takes over the communication. It informs your crew, confirms the schedule, and keeps the homeowner updated on start dates, progress, and changes, so nobody is left wondering and your phone stops ringing with &quot;when are you coming?&quot;
              </p>
              <ul className="space-y-2">
                {['Crew notified with job details and schedule', 'Homeowner updated at every milestone', 'Change orders and approvals tracked', 'Job complete triggers the review request'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EFFICIENCY + CONVERSION */}
      <section className="py-20 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Eyebrow>Why Stack</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Runs leaner. Converts more.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">Stacking is not just more services. Connected services do two things separate ones cannot.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="glass-card rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-5"><Gauge className="w-6 h-6 text-primary" /><h3 className="text-2xl font-bold text-white">Runs more efficiently</h3></div>
              <ul className="space-y-3">
                {['One system, one partner, one point of contact', 'Data entered once and shared by every layer', 'No copying leads, quotes, and updates between apps', 'Hours of calls, estimates, and admin taken off your plate'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-8 border border-primary/30">
              <div className="flex items-center gap-3 mb-5"><TrendingUp className="w-6 h-6 text-primary" /><h3 className="text-2xl font-bold text-white">Converts more</h3></div>
              <ul className="space-y-3">
                {['More visitors become leads with a chat agent on the site', 'Every call answered, so no lead goes to a competitor', 'Instant follow up and fast quotes win the job first', 'Clients kept in the loop leave better reviews and come back'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 glass-card rounded-2xl p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-3">We stack in the right order.</h3>
            <p className="text-muted-foreground leading-[1.8]">
              You do not need everything on day one. We build the foundation first, watch the numbers, and add the next layer when the data says it is time, just like Next Level. Every service you add makes the ones you already have more valuable.
            </p>
          </div>
          <CtaRow secondaryHref="/services/backend-systems" secondaryLabel="See Backend Systems" />
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="py-20 px-6 lg:px-8 relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 beam-bg opacity-60" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-[1.1]">Find your next layer.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-[1.7]">Book a free strategy call. We will look at where your business is today and map which service to stack next for the biggest jump in leads and booked jobs.</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="bg-card border border-primary/30 rounded-2xl p-6 glow-accent-sm">
              <CalWidget height="650px" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
