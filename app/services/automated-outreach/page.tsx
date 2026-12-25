import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Check,
  Mail,
  MessageSquareText,
  PhoneCall,
  Send,
  MapPin,
  ShieldCheck,
  Brain,
  PenLine,
  Rocket,
  BarChart3,
} from 'lucide-react';
import { CalWidget } from '@/components/cal-widget';
import { Eyebrow, CtaRow, ShotFrame, BestFor } from '@/components/service-ui';

const SITE_URL = 'https://www.otaisystems.com';

export const metadata: Metadata = {
  title: 'Automated Outreach for Contractors',
  description:
    'Automated email, text, cold calling, and DM outreach for Michigan home service contractors. AI finds the leads, researches each one, and books the calls.',
  alternates: { canonical: '/services/automated-outreach' },
  keywords: [
    'automated outreach',
    'automated cold email outreach for contractors',
    'AI lead generation',
    'cold email automation',
    'automated text outreach',
    'cold calling system',
    'power dialer',
    'lead reactivation',
    'automated speed to lead system',
    'AI lead follow up',
  ],
};

const channels = [
  {
    Icon: Mail,
    title: 'Email Outreach',
    tag: 'Volume + personalization',
    d: 'Scraped, verified, and researched leads get a one-to-one email written by AI, then a multi-step sequence sent from warmed inboxes through Instantly.',
    best: 'Commercial work, property managers, builders, and B2B buyers.',
    tools: ['n8n', 'Instantly'],
    href: '#email',
  },
  {
    Icon: MessageSquareText,
    title: 'Text Outreach',
    tag: 'Fast replies',
    d: 'AI-written texts that follow up, confirm appointments, reactivate old leads, and handle replies, with quiet hours and opt-outs built in.',
    best: 'Past customers, open estimates, and booked appointments that need to show.',
    tools: ['Blooio', 'n8n'],
    href: '#text',
  },
  {
    Icon: PhoneCall,
    title: 'Cold Calling',
    tag: 'Your setters, supercharged',
    d: 'Fresh local leads pulled on demand, loaded into a dialer, every call logged, callbacks scheduled, and booked appointments texted until they show.',
    best: 'Teams with setters or reps who want to dial more and track everything.',
    tools: ['Vapi', 'Telnyx', 'n8n'],
    href: '#calling',
  },
  {
    Icon: Send,
    title: 'DM Outreach',
    tag: 'Social conversations',
    d: 'Outreach on Instagram, Facebook, and LinkedIn that starts real conversations, qualifies the prospect, and pushes them to a booked call.',
    best: 'Local brands and owners whose buyers live on social media.',
    tools: ['ManyChat'],
    href: '#dm',
  },
];

const engine = [
  { Icon: MapPin, t: 'Find the leads', d: 'We scrape the businesses that fit your offer from Google Maps, LinkedIn Sales Navigator, and industry directories, by niche and by city.' },
  { Icon: ShieldCheck, t: 'Verify and clean', d: 'Emails are found and verified, names are cleaned up, and every lead is checked against your master list so no one gets contacted twice.' },
  { Icon: Brain, t: 'Research with AI', d: 'AI reads each prospect\'s website and pulls out real facts about their business, so every message references something true about them.' },
  { Icon: PenLine, t: 'Write the message', d: 'AI writes the email, text, or call script. Every message is checked against our rules, fixed automatically if it fails, and never sent if it is off.' },
  { Icon: Rocket, t: 'Send at scale', d: 'Messages go out through warmed inboxes, SMS, or your dialer queue, on a schedule built around deliverability and local calling hours.' },
  { Icon: BarChart3, t: 'Track and follow up', d: 'Opens, replies, call outcomes, and booked calls are tracked. Follow ups run on their own and your team gets alerted the moment someone is interested.' },
];

export default function AutomatedOutreachPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Automated Outreach',
    serviceType: 'Automated email, SMS, cold calling, and social DM outreach',
    description: metadata.description,
    url: `${SITE_URL}/services/automated-outreach`,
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
              <Eyebrow>Email · Text · Cold Calling · DMs</Eyebrow>
              <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-[1.1]">
                <span className="text-white">Automated outreach that</span>
                <br />
                <span className="gradient-text">fills your calendar.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-[1.7] max-w-xl">
                We find the right leads, research every one with AI, write the message, and send it at scale across email, text, phone, and social. Your team only talks to people who are interested.
              </p>
              <ul className="space-y-2 mb-8">
                {['Leads scraped and verified for your niche and cities', 'Every message researched and written by AI', 'Six figures generated for our clients through automated outreach'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" /> {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 hover:glow-accent-sm transition-all text-center">
                  Book a Strategy Call →
                </a>
                <a href="#channels" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all text-center">
                  See the Channels
                </a>
              </div>
            </div>
            <div>
              <ShotFrame src="/images/proof/Screenshot_2025-10-14_at_11_00_45_AM.png" alt="Instantly dashboard from an OTAI Systems email campaign: 3,376 sequences, 97% open rate, 21 opportunities worth $53,000" w={2150} h={916} label="Instantly · live campaign" sizes="(max-width: 1024px) 100vw, 600px" priority />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
            {[
              { v: '1,200', l: 'Emails a day, the sweet spot' },
              { v: '97%', l: 'Open rate on one campaign' },
              { v: '21', l: 'Opportunities from one campaign' },
              { v: '$53,000', l: 'Pipeline from one campaign' },
            ].map((s) => (
              <div key={s.l} className="glass-card rounded-2xl p-6 text-center border border-primary/20">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">{s.v}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHANNELS */}
      <section id="channels" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Four Channels</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Every way to reach a buyer. Automated.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">We build one channel or all four, wired together so a lead who ignores an email can still get a text or a call.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {channels.map(({ Icon, title, tag, d, best, tools, href }) => (
              <a key={title} href={href} className="glass-card rounded-2xl p-7 flex flex-col group hover:border-primary/40 transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xs text-primary tracking-widest uppercase mb-2">{tag}</p>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7] mb-4 flex-grow">{d}</p>
                <p className="text-xs text-foreground/70 leading-[1.6] mb-4"><span className="text-white font-semibold">Best for:</span> {best}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {tools.map((t) => (
                    <span key={t} className="text-[11px] rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-primary">{t}</span>
                  ))}
                </div>
                <span className="text-sm font-semibold text-primary group-hover:text-primary/80">See how it works →</span>
              </a>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">The stack behind it</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['n8n', 'Instantly', 'ManyChat', 'Vapi', 'Telnyx', 'Blooio', 'Claude', 'Apify', 'Google Maps'].map((t) => (
                <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85">{t}</span>
              ))}
            </div>
          </div>
          <CtaRow />
        </div>
      </section>

      {/* BEST FOR */}
      <section className="py-20 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Eyebrow>Which Channel Fits</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">B2B or B2C decides the channel.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">Selling to other businesses? Email leads the way. Selling to homeowners and consumers? Text, calls, and DMs do the heavy lifting. Most of our clients run two or more.</p>
          </div>
          <BestFor
            title="Who each channel works for"
            groups={[
              { label: 'B2B: email outreach', items: ['Contractors selling commercial work', 'Property managers', 'General contractors', 'Builders', 'Staffing firms', 'Agencies and consultants'] },
              { label: 'B2C or B2B: text, calling, and DMs', items: ['Home service contractors', 'Real estate teams', 'Med spas and salons', 'Gyms', 'Sales teams with setters', 'Any business with a past customer list'] },
            ]}
            replacesTitle="Manual prospecting and follow up"
            replaces={[
              'Appointment setters and SDRs cold emailing by hand',
              'Researchers building lead lists in spreadsheets',
              'Buying stale lead lists that bounce',
              'Manual follow ups, reminders, and no-show chasing',
              'Logging call outcomes and notes by hand',
              'Answering social DMs one at a time',
            ]}
          />
        </div>
      </section>


      <section className="py-20 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>The Engine</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">The whole nine yards, automated.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">Every outreach system we build runs on the same six-step engine, from finding the lead to booking the call.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engine.map(({ Icon, t, d }, i) => (
              <div key={t} className="glass-card rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-primary tracking-widest uppercase">Step {i + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7]">{d}</p>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="#email" secondaryLabel="See the email system" />
        </div>
      </section>

      {/* EMAIL */}
      <section id="email" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-start mb-14">
            <div className="lg:col-span-2">
              <Eyebrow>Email Outreach</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">Cold email that reads like you wrote it yourself.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-6">
                This is the actual n8n system behind our email campaigns. It pulls the lead list, finds and verifies every email, cleans up the name, researches the business, writes the first email, checks it, fixes it if needed, and sends the lead into Instantly. Thousands of leads a week, each one with a message written for them.
              </p>
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 mb-6">
                <p className="text-sm text-foreground/90 leading-[1.7]">
                  <span className="text-white font-semibold">Volume is up to you.</span> We can send anywhere from one email a day to 10,000 or 20,000. The sweet spot for deliverability and reply quality sits right around <span className="text-white font-semibold">1,200 a day</span>.
                </p>
              </div>
              <ul className="space-y-3">
                {[
                  'Email finding and verification so you never burn a domain on bounces',
                  'AI reads each prospect\'s website and finds a real detail to open with',
                  'Every email checked against rules, auto-fixed, with a safe fallback',
                  'Multi-step sequences from warmed inboxes with SPF, DKIM, and DMARC set up',
                  'Replies and opportunities tracked, your team alerted on every hot lead',
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <ShotFrame src="/images/outreach/n8n-email-outreach.png" alt="n8n email outreach automation: lead list pull, email verification, AI lead research, AI email writing, and send to Instantly" w={1316} h={907} label="n8n · email outreach automation" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white text-center mb-8">Real campaign dashboards.</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <ShotFrame src="/images/proof/Screenshot_2025-10-14_at_11_00_21_AM.png" alt="Instantly campaign dashboard showing 2,486 sequences started and a 94% open rate" w={2176} h={896} label="Instantly · 2,486 sequences · 94% open rate" sizes="(max-width: 768px) 100vw, 560px" />
            <ShotFrame src="/images/proof/Screenshot_2026-02-12_at_1_19_03_PM.png" alt="Instantly campaign dashboard showing 614 sequences started, a 74% open rate, and 2 opportunities worth $7,000" w={2184} h={940} label="Instantly · 614 sequences · 74% open rate · $7,000 pipeline" sizes="(max-width: 768px) 100vw, 560px" />
            <ShotFrame src="/images/proof/Screenshot_2026-02-02_at_5_27_50_PM.png" alt="Instantly step analytics showing a 4.44% reply rate on step one" w={2206} h={866} label="Instantly · step analytics" sizes="(max-width: 768px) 100vw, 560px" />
            <ShotFrame src="/images/proof/Screenshot_2025-10-14_at_11_00_45_AM.png" alt="Instantly campaign dashboard showing 21 opportunities worth $53,000" w={2150} h={916} label="Instantly · 21 opportunities · $53,000" sizes="(max-width: 768px) 100vw, 560px" />
          </div>
          <CtaRow secondaryHref="#calling" secondaryLabel="See the calling system" />
        </div>
      </section>

      {/* CALLING */}
      <section id="calling" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Cold Calling</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">A cold calling machine your setters actually use.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              Cold calling still works when the lists are fresh and every call is tracked. We built the system our own setters run on with n8n, Telnyx, and Vapi: leads on demand, a dialer that logs everything, AI voice when you want it, and texts that make sure booked calls actually show up.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 items-center mb-16">
            <div className="lg:col-span-3">
              <ShotFrame src="/images/outreach/n8n-lead-scraper.png" alt="n8n lead scraper bot that pulls fresh Google Maps leads for cold callers and removes duplicates" w={1440} h={820} label="n8n · lead scraper bot" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
            <div className="lg:col-span-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Step 1 · Fresh leads on demand</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3 leading-[1.25]">Type one command. Get a fresh list.</h3>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                A caller types /lead in Telegram. The bot checks who they are and their daily limit, picks the next city on the queue that still has calling hours left in the lead&apos;s time zone, scrapes Google Maps, removes anyone already on the master list, and sends back a clean list in seconds.
              </p>
              <ul className="space-y-2">
                {['Only hands out cities with calling hours left', 'Every lead deduped against the master list', 'Daily pull limits per caller', 'Auto-retries and alerts if a scrape fails'].map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 items-center mb-16">
            <div className="lg:col-span-2 lg:order-1 order-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Step 2 · The dialer</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3 leading-[1.25]">Every call logged. Every callback scheduled.</h3>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                Each caller gets a Dial page in your own app. Their leads load with the business type, rating, website, and the lead&apos;s local time, so nobody calls a shop after hours. Calls run on Telnyx lines right from the browser, and Vapi AI voice can take calls on when you want AI in the mix.
              </p>
              <ul className="space-y-2">
                {['Daily dial goals, answers, callbacks, and bookings tracked live', 'Lead\'s local time and open hours shown before every call', 'Last result, attempts, and notes on every lead', 'Leaderboard and commission tracking for your team'].map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3 lg:order-2 order-1">
              <ShotFrame src="/images/outreach/dialer.png" alt="OTAI dialer showing a caller's HVAC contractor leads, local time, daily dial stats, and call button" w={2924} h={1526} label="OTAI App · Dial" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <ShotFrame src="/images/outreach/n8n-dialer-api.png" alt="n8n dialer backend that loads each caller's leads and saves call outcomes" w={1232} h={980} label="n8n · dialer backend" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
            <div className="lg:col-span-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Step 3 · The backend</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3 leading-[1.25]">Every outcome written back instantly.</h3>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                Behind the dialer, n8n serves each caller only their own leads and writes every result, attempt, callback time, and note back to the master list the second the call ends. A secure token locks it to your app.
              </p>
              <ul className="space-y-2">
                {['No spreadsheets for your callers', 'One master list, always up to date', 'End of day reports posted automatically'].map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
          <CtaRow secondaryHref="#text" secondaryLabel="See the text system" />
        </div>
      </section>

      {/* TEXT */}
      <section id="text" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Text Outreach</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Texts that get replies and get people to show.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              Text has the highest response rate of any channel. We use it to follow up on leads, bring old customers back, and make sure every booked appointment shows up. Texts send through Blooio. AI writes each one, reads every reply, and knows when to hand it to a human.
            </p>
          </div>
          <div className="space-y-10">
            <div className="grid lg:grid-cols-5 gap-10 items-center">
              <div className="lg:col-span-2">
                <span className="text-xs font-semibold tracking-widest uppercase text-primary">The moment a call is booked</span>
                <h3 className="text-2xl font-bold text-white mt-2 mb-3 leading-[1.25]">Every booking gets its own text schedule.</h3>
                <p className="text-muted-foreground leading-[1.8]">
                  When a setter books a call, AI reads their notes, saves the lead, and schedules every reminder text. Reschedules replace the schedule. Cancellations stop the texts and send a no-pressure reply. The team gets a heads up in Telegram either way.
                </p>
              </div>
              <div className="lg:col-span-3">
                <ShotFrame src="/images/outreach/n8n-text-booking-intake.png" alt="n8n booking intake automation that schedules reminder texts for every booked call" w={1568} h={640} label="n8n · booking intake" sizes="(max-width: 1024px) 100vw, 720px" />
              </div>
            </div>
            <div className="grid lg:grid-cols-5 gap-10 items-center">
              <div className="lg:col-span-3 lg:order-1 order-2">
                <ShotFrame src="/images/outreach/n8n-text-sender.png" alt="n8n text sender that writes each text with AI, sends through Blooio, respects quiet hours, and auto-cancels unconfirmed bookings" w={1568} h={527} label="n8n + Blooio · AI text sender" sizes="(max-width: 1024px) 100vw, 720px" />
              </div>
              <div className="lg:col-span-2 lg:order-2 order-1">
                <span className="text-xs font-semibold tracking-widest uppercase text-primary">Running every minute</span>
                <h3 className="text-2xl font-bold text-white mt-2 mb-3 leading-[1.25]">Written by AI. Checked before it sends.</h3>
                <ul className="space-y-2">
                  {['AI writes every text, then it is checked against the rules', 'Quiet hours and daily text limits respected', 'Replies handled: confirm, reschedule, stop, or questions', 'Human takeover the moment your team jumps in', 'Unconfirmed bookings verified, then auto-cancelled'].map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <CtaRow secondaryHref="#dm" secondaryLabel="See DM outreach" />
        </div>
      </section>

      {/* DM */}
      <section id="dm" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-start mb-12">
            <div className="lg:col-span-2">
              <Eyebrow>DM Outreach</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">Every DM answered. Every lead routed.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-6">
                Some buyers never open a cold email but answer a DM in minutes. We build DM systems in ManyChat that greet every message, figure out what the person wants, tag them, and send them to the right next step, whether that is a free estimate, a talk with your team, or a job application.
              </p>
              <p className="text-muted-foreground leading-[1.8] mb-6">
                For Elite Paint, the bot greets every DM, asks what kind of project it is (interior, exterior, cabinets, or commercial), sends the matching free estimate link, tags the lead, and hands off to the team when someone asks for a person.
              </p>
              <ul className="space-y-3">
                {['Instant reply to every DM, day or night', 'AI understands what the person is asking for', 'Leads tagged by project type and intent', 'Free estimate links, team handoff, and hiring replies built in'].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <ShotFrame src="/images/outreach/manychat-quote-flow.png" alt="ManyChat Instagram DM flow for Elite Paint that routes interior, exterior, cabinet, and commercial leads to free estimate links" w={1606} h={770} label="ManyChat · Elite Paint quote flow" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <ShotFrame src="/images/outreach/manychat-greeting.png" alt="ManyChat greeting flow that tags new contacts and routes them to estimates or the team" w={1856} h={892} label="ManyChat · greeting and routing" sizes="(max-width: 768px) 100vw, 560px" />
              <p className="text-sm text-muted-foreground mt-3 leading-[1.6]">New contacts get greeted and tagged. Existing customers, vendors, and handoff requests skip straight to the right path.</p>
            </div>
            <div>
              <ShotFrame src="/images/outreach/manychat-hiring.png" alt="ManyChat flow that detects job seekers and sends the application link" w={1134} h={650} label="ManyChat · hiring replies" sizes="(max-width: 768px) 100vw, 560px" />
              <p className="text-sm text-muted-foreground mt-3 leading-[1.6]">AI spots when someone is asking about a job, sends the application link, and tags them as an applicant, so sales DMs stay clean.</p>
            </div>
          </div>
          <CtaRow />
        </div>
      </section>

      {/* WHO */}
      <section className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Built for Contractors</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Who automated outreach works for.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: 'Contractors chasing commercial work', d: 'Get in front of property managers, general contractors, builders, and facility managers every week without making the calls yourself.' },
              { t: 'Contractors with a database', d: 'Past customers and old estimates are the cheapest jobs you will ever book. Reactivation campaigns bring them back by text and email.' },
              { t: 'Teams with setters or sales reps', d: 'Give your reps fresh local lists, a dialer that tracks every call, and texts that make sure the appointments they book actually show.' },
            ].map((c) => (
              <div key={c.t} className="glass-card rounded-2xl p-7">
                <h3 className="text-lg font-bold text-white mb-3">{c.t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7]">{c.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { t: 'Done for you', items: ['Lead sourcing and verification', 'Inbox, domain, and SMS setup', 'AI research and message writing', 'Campaigns built and launched'] },
              { t: 'Run the right way', items: ['SPF, DKIM, and DMARC configured', 'Opt-outs and quiet hours respected', 'Deliverability monitored', 'Reporting on replies and booked calls'] },
            ].map((c, i) => (
              <div key={c.t} className={`rounded-2xl p-8 border ${i === 1 ? 'border-primary/50 bg-primary/5' : 'glass-card border-primary/20'}`}>
                <h3 className="text-xl font-bold text-white mb-4">{c.t}</h3>
                <ul className="space-y-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="/services/ai-websites" secondaryLabel="Pair it with an AI website" />
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="py-20 px-6 lg:px-8 relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 beam-bg opacity-60" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-[1.1]">Ready to stop chasing leads by hand?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-[1.7]">
              Book a free strategy call. We will map out which channels fit your business, who we would target, and what the first campaign looks like.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="bg-card border border-primary/30 rounded-2xl p-6 glow-accent-sm">
              <CalWidget height="650px" />
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            New to AI systems? <Link href="/blog/ai-agents-vs-automation-vs-llms" className="text-primary hover:text-primary/80 underline underline-offset-4">Read: AI Agents vs. Automation vs. LLMs</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
