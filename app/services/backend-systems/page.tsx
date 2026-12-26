import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Inbox, FileText, Calculator, UserCheck, Star, Search, PenTool, Hammer, Activity } from 'lucide-react';
import { CalWidget } from '@/components/cal-widget';
import { Eyebrow, CtaRow, ShotFrame, BestFor } from '@/components/service-ui';

const SITE_URL = 'https://www.otaisystems.com';

export const metadata: Metadata = {
  title: 'Backend Automation for Michigan Contractors',
  description:
    'Workflow automation for home service companies: lead intake, job documentation, QuickBooks bookkeeping, hiring, and review systems built around the tools you already use.',
  alternates: { canonical: '/services/backend-systems' },
  keywords: [
    'backend automation for contracting businesses',
    'workflow automation for home service companies',
    'CRM automation',
    'automate invoicing and follow up for contractors',
    'QuickBooks automation for contractors',
    'contractor document automation',
    'automated review request after job completion',
    'hiring automation',
    'n8n automation for small business',
    'business automation Michigan',
  ],
};

const systems = [
  { Icon: Inbox, n: '01', t: 'Lead intake and CRM pipeline', d: 'Every lead from your website, phone, and ads lands in one place, gets an instant reply, and moves through your pipeline automatically.' },
  { Icon: FileText, n: '02', t: 'Job documentation', d: 'Estimates, contracts, change orders, receipts, and photos filed, named, and organized for every job without anyone touching a folder.' },
  { Icon: Calculator, n: '03', t: 'Bookkeeping and QuickBooks', d: 'Sales receipts, bills, and deposits created in QuickBooks automatically, with a running log your accountant can actually use.' },
  { Icon: UserCheck, n: '04', t: 'Hiring and applicant qualification', d: 'Applications screened, scored, and sorted so you only spend time on the people worth interviewing.' },
  { Icon: Star, n: '05', t: 'Reviews, reminders, and reactivation', d: 'Review requests after every job, maintenance reminders on schedule, and past customers brought back for repeat work.' },
];

export default function BackendSystemsPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Backend Systems',
    serviceType: 'Backend workflow automation for home service contractors',
    description: metadata.description,
    url: `${SITE_URL}/services/backend-systems`,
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
              <Eyebrow>Backend Systems · Workflow Automation</Eyebrow>
              <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-[1.1]">
                <span className="text-white">The backend that runs</span>
                <br />
                <span className="gradient-text">while you run jobs.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-[1.7] max-w-xl">
                Leads, paperwork, bookkeeping, hiring, and follow up are where contracting businesses lose the most time. We automate the backend of your business so the work behind every job happens on its own, built around the tools you already use.
              </p>
              <ul className="space-y-2 mb-8">
                {['Built around your CRM, accounting, and field service software', 'Every step tracked, logged, and alerting you when it matters', '150+ automations built for businesses like yours'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-foreground/80"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {t}</li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 hover:glow-accent-sm transition-all text-center">Book a Strategy Call →</a>
                <a href="#systems" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all text-center">See the 5 Systems</a>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-primary/25 glow-accent-sm">
              <div className="flex items-center justify-between mb-5">
                <p className="text-xs uppercase tracking-widest text-primary">Your backend, automated</p>
                <span className="flex items-center gap-2 text-xs text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> All systems running</span>
              </div>
              <div className="space-y-3">
                {[
                  { Icon: Inbox, t: 'Lead intake', e: 'New estimate request routed to your estimator' },
                  { Icon: FileText, t: 'Job documentation', e: 'Signed contract filed to the job folder' },
                  { Icon: Calculator, t: 'Bookkeeping', e: 'Sales receipt created in QuickBooks' },
                  { Icon: UserCheck, t: 'Hiring', e: 'Qualified applicant sent to you for review' },
                  { Icon: Star, t: 'Reviews', e: 'Review request sent after job completion' },
                ].map(({ Icon, t, e }) => (
                  <div key={t} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0"><Icon className="w-5 h-5 text-primary" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">{t}</p>
                      <p className="text-xs text-muted-foreground truncate">{e}</p>
                    </div>
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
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
            title="Growing home service contractors"
            subtitle="Contractors doing real volume whose office, or whose owner, is buried in admin work that keeps growing with every new job."
            groups={[
              { label: 'Business type', items: ['B2C', 'B2B', 'Growing teams'] },
              { label: 'Trades', items: ['Remodelers', 'Builders', 'Carpenters', 'Roofers', 'HVAC', 'Plumbers', 'Electricians', 'Painters', 'Landscapers'] },
            ]}
            replacesTitle="Hours of office admin every week"
            replaces={[
              'Office staff copying leads, jobs, and invoices between apps',
              'Manual bookkeeping entry into QuickBooks',
              'Filing estimates, contracts, receipts, and job photos by hand',
              'Reading and screening every job application',
              'Remembering to ask for reviews and follow up with past customers',
            ]}
          />
        </div>
      </section>

      {/* 5 SYSTEMS OVERVIEW */}
      <section id="systems" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>The 5 Most Wanted Systems</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">The five backend systems that let contractors scale.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">These are the systems home service contractors ask us for most, because they are where the most hours and the most money leak out.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
            {systems.map(({ Icon, n, t, d }) => (
              <a key={n} href={`#system-${n}`} className="glass-card rounded-2xl p-6 flex flex-col group hover:border-primary/40 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center"><Icon className="w-5 h-5 text-primary" /></div>
                  <span className="text-2xl font-bold gradient-text">{n}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7] mb-4 flex-grow">{d}</p>
                <span className="text-sm font-semibold text-primary">See it →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SYSTEM 01 LEAD INTAKE */}
      <section id="system-01" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">System 01</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-5 leading-[1.15]">Lead intake and CRM pipeline.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                What happens after a lead comes in decides whether you win the job. This system catches every lead from your website forms, calls, ads, and DMs, sorts it by type, sends the right instant reply, notifies the right person on your team, and logs it in your CRM so the sales process starts right away.
              </p>
              <ul className="space-y-2">
                {['Every form and lead source routed by request type', 'Instant reply to the customer, alert to your team', 'Logged in your CRM with the details already filled in', 'Follow ups scheduled until the estimate is booked', 'Automated speed to lead so no inquiry waits'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                ))}
              </ul>
            </div>
            <ShotFrame src="/images/backend/make-lead-routing.png" alt="Make.com lead routing automation that sorts form submissions by type, emails the customer and team, and logs each lead" w={1090} h={800} label="Make.com · lead intake and routing" sizes="(max-width: 1024px) 100vw, 560px" />
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <ShotFrame src="/images/proof/systems/direct-staff-router.webp" alt="Direct Staff lead routing automation that splits website submissions into hiring requests and job seekers" w={470} h={370} label="Live for Direct Staff · lead routing" sizes="(max-width: 768px) 100vw, 560px" />
            <ShotFrame src="/images/proof/systems/direct-staff-leads.webp" alt="Direct Staff website leads arriving as branded notification emails, contact details redacted" w={532} h={657} label="Direct Staff · leads delivered, redacted" sizes="(max-width: 768px) 100vw, 560px" />
          </div>
        </div>
      </section>

      {/* SYSTEM 02 DOCUMENTATION */}
      <section id="system-02" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3 lg:order-1 order-2">
              <ShotFrame src="/images/backend/make-document-processing.png" alt="Make.com document automation that reads job documents with AI, files them in Google Drive, and logs them for a contractor" w={1544} h={926} label="Make.com · automated job documentation" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
            <div className="lg:col-span-2 lg:order-2 order-1">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">System 02</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-5 leading-[1.15]">Automated job documentation.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                Paperwork is the silent killer of a growing contracting business. This system reads incoming documents with AI, figures out which job and which type they are, renames them, files them in the right Google Drive folder, logs them in a sheet, and emails the right person when something needs a signature or a decision.
              </p>
              <ul className="space-y-2">
                {['Estimates, contracts, change orders, and receipts filed by job', 'AI reads each document and pulls out the key details', 'Every job folder built the same way, every time', 'Alerts when a document needs attention'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
          <CtaRow />
        </div>
      </section>

      {/* SYSTEM 03 QUICKBOOKS */}
      <section id="system-03" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">System 03</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-5 leading-[1.15]">Bookkeeping that does itself.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                We connect your sales and job data straight into QuickBooks Online. When a sale comes in, the system finds the customer and items, creates the sales receipt, records bills, pulls deposits, and logs every transaction to a sheet. When something does not match, it emails the owner instead of guessing.
              </p>
              <ul className="space-y-2">
                {['Sales receipts created automatically in QuickBooks', 'Bills and deposits recorded and matched', 'Every transaction logged for your accountant', 'Exceptions flagged by email, never forced through'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <ShotFrame src="/images/backend/make-quickbooks-documentation.png" alt="Make.com QuickBooks automation creating sales receipts, bills, and deposits for a contractor and logging them to Google Sheets" w={1840} h={890} label="Make.com · QuickBooks bookkeeping automation" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM 04 HIRING */}
      <section id="system-04" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">System 04</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-2 mb-4">Hiring and applicant qualification.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              Finding good help is one of the hardest parts of scaling a trade business. This system screens every application the moment it comes in, filters out the ones that do not meet your requirements, uses AI to score the answers, sends the best candidates to you for review, and books the interview once you approve.
            </p>
          </div>
          <ShotFrame src="/images/backend/n8n-hiring-qualification.png" alt="n8n hiring automation that filters applications, scores answers with AI, sends video reviews to the owner, and books interviews" w={2406} h={850} label="n8n · applicant qualification and interview booking" sizes="100vw" />
          <div className="grid md:grid-cols-4 gap-5 mt-10">
            {[
              { t: 'Hard filters', d: 'Instant pass or fail on your must-haves: availability, equipment, experience, location.' },
              { t: 'AI scoring', d: 'Answers scored for quality, and copy-paste AI answers flagged.' },
              { t: 'Owner review', d: 'You get one clean email with the summary and a yes or no button.' },
              { t: 'Interview booked', d: 'Approved applicants get the booking link automatically.' },
            ].map((c) => (
              <div key={c.t} className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">{c.t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
          <CtaRow />
        </div>
      </section>

      {/* SYSTEM 05 REVIEWS */}
      <section id="system-05" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">System 05</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-5 leading-[1.15]">Reviews, reminders, and reactivation.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                The cheapest job you will ever book comes from a customer you already served. This system sends an automated review request the moment a job is marked complete, schedules maintenance and seasonal reminders, and runs reactivation campaigns to past customers so your calendar stays full in the slow months.
              </p>
              <ul className="space-y-2">
                {['Automated review request after job completion', 'Seasonal and maintenance reminders on schedule', 'Past customer reactivation by text and email', 'Happy customers sent to Google, unhappy ones to you first'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-primary/20">
              <div className="flex items-center justify-between mb-5">
                <p className="text-xs uppercase tracking-widest text-primary">How it flows</p>
                <span className="flex items-center gap-1" aria-label="5 star review">
                  {[0, 1, 2, 3, 4].map((k) => (
                    <Star key={k} className="bs-star w-4 h-4 text-amber-400 fill-amber-400" style={{ animationDelay: `${k * 0.12}s` }} />
                  ))}
                </span>
              </div>
              <div className="relative">
                <div className="absolute left-[27px] top-6 bottom-6 w-px bg-primary/20 overflow-hidden" aria-hidden="true">
                  <span className="bs-flow absolute left-1/2 -translate-x-1/2 w-1.5 h-10 rounded-full bg-gradient-to-b from-transparent via-primary to-transparent" />
                </div>
                <div className="space-y-3">
                  {[
                    { t: 'Job marked complete', d: 'In your CRM or field service app' },
                    { t: 'Review request sent', d: 'Text and email with your Google review link' },
                    { t: 'Reminder scheduled', d: 'Next maintenance or seasonal service' },
                    { t: 'Reactivation campaign', d: 'Past customers invited back before the slow season' },
                  ].map((s, i) => (
                    <div key={s.t} className="bs-step relative flex items-center gap-4 rounded-xl border border-white/10 px-3 py-3" style={{ animationDelay: `${i * 2 - 8}s` }}>
                      <span className="bs-dot bg-[rgb(32,24,52)] text-violet-400 relative z-10 w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0" style={{ animationDelay: `${i * 2 - 8}s` }}>{i + 1}</span>
                      <div>
                        <p className="text-white font-semibold">{s.t}</p>
                        <p className="text-sm text-muted-foreground">{s.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUILT AROUND YOUR STACK */}
      <section className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Eyebrow>Built Around Your Backend</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">We build around what you already use.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              Every contractor&apos;s backend is different. Some run everything in QuickBooks and Google Sheets, some live in a field service app, some have a CRM nobody updates. We map how your business actually runs first, then build the automation around your tools instead of forcing you onto new ones.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {['QuickBooks Online', 'Google Workspace', 'Google Sheets', 'Google Drive', 'Airtable', 'Supabase', 'Your CRM', 'Your field service app', 'Gmail and Outlook', 'n8n', 'Make.com', 'Claude and OpenAI'].map((t) => (
              <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85">{t}</span>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: Search, t: 'Map your backend', d: 'We walk through how leads, jobs, paperwork, and money move through your business today and where the hours go.' },
              { Icon: PenTool, t: 'Design the system', d: 'We pick the highest-impact system first and design it around the tools you already pay for.' },
              { Icon: Hammer, t: 'Build and test', d: 'We build it, test it against real scenarios, and add alerts for anything that needs a human.' },
              { Icon: Activity, t: 'Launch and monitor', d: 'It goes live, we watch it run, and we improve it as your business grows.' },
            ].map(({ Icon, t, d }, i) => (
              <div key={t} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center"><Icon className="w-5 h-5 text-primary" /></div>
                  <span className="text-xs font-semibold text-primary tracking-widest uppercase">Step {i + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7]">{d}</p>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="/services/ai-agents" secondaryLabel="Add an AI agent on top" />
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="py-20 px-6 lg:px-8 relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 beam-bg opacity-60" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-[1.1]">Ready to get out of the office?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-[1.7]">Book a free strategy call. We will map your backend and tell you which system would give you the most time and money back first.</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="bg-card border border-primary/30 rounded-2xl p-6 glow-accent-sm">
              <CalWidget height="650px" />
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            New to automation? <Link href="/blog/ai-agents-vs-automation-vs-llms" className="text-primary hover:text-primary/80 underline underline-offset-4">Read: AI Agents vs. Automation vs. LLMs</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
