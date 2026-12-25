import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, PhoneCall, MessagesSquare, MessageSquareText, Send, Mail, Zap, Target, Repeat, Trash2, FolderOpen, Bell, UserPlus } from 'lucide-react';
import { CalWidget } from '@/components/cal-widget';
import { Eyebrow, CtaRow, ShotFrame, BestFor } from '@/components/service-ui';

const SITE_URL = 'https://www.otaisystems.com';

export const metadata: Metadata = {
  title: 'AI Agents & AI Receptionists for Business',
  description:
    'AI voice receptionists, website chat agents, text agents, DM agents, and email agents that answer, qualify, book, and sort work 24/7 for contractors and service businesses.',
  alternates: { canonical: '/services/ai-agents' },
  keywords: [
    'AI receptionist',
    'AI receptionist for contractors',
    'AI voice agent',
    'AI phone agent',
    'AI answering service for contractors after hours',
    'AI chatbot for business',
    'AI text agent',
    'Instagram DM agent',
    'AI email agent',
    'AI receptionist for roofing companies',
    'AI voice agent for HVAC companies',
  ],
};

const agents = [
  { Icon: PhoneCall, title: 'Voice Agent', role: 'AI receptionist', d: 'Answers every call, qualifies the caller, books the appointment, and logs it, 24 hours a day.', tools: ['Vapi', 'Telnyx', 'n8n'], href: '#voice' },
  { Icon: MessagesSquare, title: 'Chat Agent', role: 'Website assistant', d: 'Lives on your website, answers questions, recommends products or services, and books or captures the lead.', tools: ['Voiceflow', 'n8n'], href: '#chat' },
  { Icon: MessageSquareText, title: 'Text Agent', role: 'Inbound text handler', d: 'Replies to every inbound text, answers questions, books, confirms, and hands off to your team when needed.', tools: ['Blooio', 'n8n'], href: '#text' },
  { Icon: Send, title: 'DM Agent', role: 'Social inbox', d: 'Answers Instagram and Facebook DMs, routes each person by what they want, and sends them to the right next step.', tools: ['ManyChat'], href: '#dm' },
  { Icon: Mail, title: 'Email Agent', role: 'Back-office inbox', d: 'Reads every incoming email, sorts it, files it, trashes the junk, and tells you only about the ones that matter.', tools: ['n8n', 'Claude', 'Gmail'], href: '#email' },
];

const matrix: { industry: string; type: string; marks: boolean[] }[] = [
  { industry: 'Home service contractors (HVAC, plumbing, roofing, painting, landscaping)', type: 'B2C', marks: [true, true, true, true, true] },
  { industry: 'Dental and medical offices', type: 'B2C', marks: [true, true, true, false, true] },
  { industry: 'Law firms', type: 'B2C', marks: [true, true, false, false, true] },
  { industry: 'E-commerce stores', type: 'B2C', marks: [false, true, true, true, true] },
  { industry: 'Med spas, salons, and gyms', type: 'B2C', marks: [true, true, true, true, false] },
  { industry: 'Real estate teams', type: 'B2C', marks: [true, true, true, true, true] },
  { industry: 'Staffing and recruiting firms', type: 'B2B', marks: [true, false, true, true, true] },
];

export default function AiAgentsPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Agents',
    serviceType: 'AI voice receptionists, chat agents, text agents, DM agents, and email agents',
    description: metadata.description,
    url: `${SITE_URL}/services/ai-agents`,
    provider: { '@type': 'ProfessionalService', name: 'OTAI Systems', url: SITE_URL },
    areaServed: [
      { '@type': 'State', name: 'Michigan' },
      { '@type': 'Country', name: 'United States' },
    ],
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
              <Eyebrow>Voice · Chat · Text · DM · Email</Eyebrow>
              <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-[1.1]">
                <span className="text-white">AI agents that never</span>
                <br />
                <span className="gradient-text">miss a call, text, or lead.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-[1.7] max-w-xl">
                We build AI agents that answer your phones, chat on your website, reply to texts and DMs, and sort your inbox. Each one is connected to your calendar, CRM, and backend, so it does the whole job, not just the first sentence.
              </p>
              <ul className="space-y-2 mb-8">
                {['An AI receptionist that runs from first call to booked job', 'Connected to your calendar, CRM, and backend systems', 'Built custom for your business, your voice, your rules'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-foreground/80"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {t}</li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 hover:glow-accent-sm transition-all text-center">Book a Strategy Call →</a>
                <a href="#agents" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all text-center">See the Agents</a>
              </div>
            </div>
            <ShotFrame src="/images/agents/vapi-hvac.png" alt="Vapi AI voice receptionist built by OTAI Systems for an HVAC company, with transcriber, model, voice, and system prompt" w={2904} h={1546} label="Vapi · HVAC receptionist agent" sizes="(max-width: 1024px) 100vw, 600px" priority />
          </div>
        </div>
      </section>

      {/* WHAT AN AGENT IS */}
      <section className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>How Agents Work Best</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">One objective. Done every time.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              The best AI agents handle one job that happens often, usually every day, and start the moment something happens. A call comes in. A form is filled out. An email lands. The agent takes it from there.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { Icon: Target, t: 'One clear objective', d: 'Book the appointment. Answer the question. Sort the email. A focused agent is faster, cheaper, and far more reliable than one trying to do everything.' },
              { Icon: Repeat, t: 'Happens often', d: 'If your team does it every day, it is a candidate. The more often it happens, the more time and money the agent gives back.' },
              { Icon: Zap, t: 'Triggered by an action', d: 'A ring, a text, a DM, an email, a new lead. The agent starts on its own, so nothing waits for someone to notice it.' },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="glass-card rounded-2xl p-7">
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-primary" /></div>
                <h3 className="text-lg font-bold text-white mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7]">{d}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            Want the full breakdown? <Link href="/blog/ai-agents-vs-automation-vs-llms" className="text-primary hover:text-primary/80 underline underline-offset-4">Read: AI Agents vs. Automation vs. LLMs</Link>
          </p>
        </div>
      </section>

      {/* AGENT TYPES */}
      <section id="agents" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Five Agents</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">An agent for every channel your customers use.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
            {agents.map(({ Icon, title, role, d, tools, href }) => (
              <a key={title} href={href} className="glass-card rounded-2xl p-6 flex flex-col group hover:border-primary/40 transition-all">
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-primary" /></div>
                <p className="text-xs text-primary tracking-widest uppercase mb-1">{role}</p>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7] mb-4 flex-grow">{d}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {tools.map((t) => <span key={t} className="text-[11px] rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-primary">{t}</span>)}
                </div>
                <span className="text-sm font-semibold text-primary">See it →</span>
              </a>
            ))}
          </div>
          <CtaRow />
        </div>
      </section>

      {/* VOICE */}
      <section id="voice" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-start mb-12">
            <div className="lg:col-span-2">
              <Eyebrow>Voice Agent · AI Receptionist</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">A receptionist that never misses a call.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                Built on Vapi with Telnyx phone lines. Your AI receptionist picks up every call in seconds, sounds like a real person on your team, and is connected to your calendar, CRM, and n8n backend, so it runs the full job from the first ring to a booked appointment.
              </p>
              <p className="text-muted-foreground leading-[1.8]">
                Every agent gets its own voice, name, personality, and rules: one question at a time, never re-ask what the caller already said, and always confirm details before booking.
              </p>
            </div>
            <div className="lg:col-span-3">
              <ShotFrame src="/images/agents/vapi-legal.png" alt="Vapi AI intake agent for a law firm with cost, latency, model, and voice settings" w={2918} h={1544} label="Vapi · law firm intake agent" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
          </div>
          <div className="mb-12">
            <BestFor
              title="Phone-heavy service businesses"
              subtitle="Any business where a missed call is a missed job. If your phone rings while your hands are busy, this is for you."
              groups={[
                { label: 'Business type', items: ['B2C', 'B2B with inbound calls'] },
                { label: 'Industries', items: ['HVAC', 'Plumbing', 'Roofing', 'Electrical', 'Painting', 'Landscaping', 'Remodeling', 'Dental offices', 'Law firms', 'Med spas'] },
              ]}
              replacesTitle="Your front desk, start to finish"
              replaces={[
                'Receptionist or front desk staff answering calls',
                'After-hours answering service and voicemail',
                'Qualifying callers and collecting job details',
                'Booking, rescheduling, and confirming appointments on your calendar',
                'Answering FAQs on pricing, service areas, and hours',
                'Taking callback requests and logging every call in your CRM',
                'Transferring urgent calls to the right person',
              ]}
            />
          </div>
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <ShotFrame src="/images/agents/vapi-tools.png" alt="Vapi agent tools connected to n8n and Google Calendar for booking, lead capture, and callback requests" w={2904} h={1528} label="Vapi · agent tools connected to the backend" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
            <div className="lg:col-span-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Connected to your backend</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3 leading-[1.25]">Tools that let it actually do the work.</h3>
              <p className="text-muted-foreground leading-[1.8] mb-4">
                An AI receptionist is only as good as what it is connected to. Each agent gets tools wired to your systems through n8n and Google Calendar: check availability, book the appointment, capture the lead, look up a customer, request a callback, and log the call.
              </p>
              <ul className="space-y-2">
                {['Live calendar availability and booking', 'Lead capture straight into your CRM', 'Customer lookups and callback requests', 'Call summaries and logs after every call'].map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
          <CtaRow secondaryHref="/services/backend-systems" secondaryLabel="See Backend Systems" />
        </div>
      </section>

      {/* CHAT */}
      <section id="chat" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center mb-12">
            <div>
              <Eyebrow>Chat Agent · Website Assistant</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">Turn website visitors into buyers and bookings.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                A chat agent lives on your website and talks to every visitor in real time. It answers questions from your own knowledge base, recommends the right product or service, and either completes the sale, books the appointment, or captures the lead for your team.
              </p>
              <p className="text-muted-foreground leading-[1.8]">
                It works best for e-commerce stores, where questions about products, orders, and returns never stop. It works just as well for contractors, handling quote requests and booking estimates while you are on a job. The chat on this site is one of ours.
              </p>
            </div>
            <div className="max-w-sm w-full mx-auto">
              <ShotFrame src="/images/agents/chat-agent-nlc.png" alt="Website chat agent built by OTAI Systems for Next Level Trim and Customs, offering a free quote or answering questions" w={796} h={1346} sizes="384px" />
              <p className="text-xs text-muted-foreground mt-3 text-center">The chat agent on Next Level Carpentry&apos;s website, built on Voiceflow.</p>
            </div>
          </div>
          <BestFor
            title="Businesses with website traffic"
            subtitle="If people visit your site and leave without buying or reaching out, a chat agent catches them."
            groups={[
              { label: 'Business type', items: ['B2C', 'E-commerce first', 'B2B with inbound leads'] },
              { label: 'Industries', items: ['E-commerce stores', 'Home service contractors', 'Dental and medical', 'Law firms', 'Real estate', 'Gyms and studios'] },
            ]}
            replacesTitle="Live chat and first-line support"
            replaces={[
              'Live chat reps and first-line customer support',
              'Answering product, order, shipping, and return questions',
              'Contact forms that sit unanswered for hours',
              'Qualifying website leads and booking estimates',
              'Product and service recommendations',
            ]}
          />
          <CtaRow />
        </div>
      </section>

      {/* TEXT */}
      <section id="text" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-center mb-12">
            <div className="lg:col-span-2">
              <Eyebrow>Text Agent · Inbound Texts</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">Every text answered in seconds.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                If your customers mostly text you, a text agent handles the inbox. Built on Blooio with iMessage and SMS, it reads every inbound message, answers questions, books and confirms appointments, and hands the conversation to your team the moment a human is needed.
              </p>
              <ul className="space-y-2">
                {['iMessage and SMS from your business number', 'Answers, books, confirms, and reschedules', 'Quiet hours and opt-outs respected', 'Instant human takeover when your team jumps in'].map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-foreground/85"><Check className="w-4 h-4 text-primary flex-shrink-0" /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <ShotFrame src="/images/agents/blooio-analytics.png" alt="Blooio messaging analytics showing iMessage and SMS traffic, replies, and active lines" w={2898} h={1528} label="Blooio · message analytics" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
          </div>
          <BestFor
            title="Text-first businesses"
            subtitle="If your customers would rather text than call, this is where they should be answered."
            groups={[
              { label: 'Business type', items: ['B2C', 'B2B'] },
              { label: 'Industries', items: ['Home service contractors', 'Med spas and salons', 'Real estate', 'Gyms', 'Staffing and recruiting'] },
            ]}
            replacesTitle="Texting back by hand"
            replaces={[
              'Office staff texting customers back one by one',
              'Missed texts that never get a reply',
              'Appointment confirmations and reminders by hand',
              'Answering the same questions over and over',
            ]}
          />
          <CtaRow />
        </div>
      </section>

      {/* DM */}
      <section id="dm" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-start mb-10">
            <div className="lg:col-span-2">
              <Eyebrow>DM Agent · Social Inbox</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">Your Instagram and Facebook inbox, handled.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                Built in ManyChat. Every DM gets an instant reply. The agent figures out what the person wants, tags them, and sends them to the right next step: a free estimate, your team, a product, or a job application. For Elite Paint, it routes interior, exterior, cabinet, and commercial leads to the right estimate link automatically.
              </p>
            </div>
            <div className="lg:col-span-3">
              <ShotFrame src="/images/outreach/manychat-quote-flow.png" alt="ManyChat Instagram DM agent for Elite Paint routing leads by project type" w={1606} h={770} label="ManyChat · Elite Paint DM agent" sizes="(max-width: 1024px) 100vw, 720px" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <ShotFrame src="/images/outreach/manychat-greeting.png" alt="ManyChat greeting flow that tags new contacts and routes them" w={1856} h={892} label="ManyChat · greeting and routing" sizes="(max-width: 768px) 100vw, 560px" />
            <ShotFrame src="/images/outreach/manychat-hiring.png" alt="ManyChat flow that detects job seekers and sends the application link" w={1134} h={650} label="ManyChat · hiring replies" sizes="(max-width: 768px) 100vw, 560px" />
          </div>
          <BestFor
            title="Brands that get DMs"
            subtitle="If people message your social accounts asking for quotes, prices, or jobs, every one of those is a lead."
            groups={[
              { label: 'Business type', items: ['B2C', 'Local brands'] },
              { label: 'Industries', items: ['Home service contractors', 'E-commerce stores', 'Med spas and salons', 'Gyms', 'Restaurants and lounges', 'Real estate'] },
            ]}
            replacesTitle="Answering DMs by hand"
            replaces={[
              'A social media manager watching the inbox all day',
              'Leads that go cold waiting on a DM reply',
              'Sorting quote requests, customers, vendors, and job seekers',
              'Sending the same estimate and application links over and over',
            ]}
          />
          <CtaRow />
        </div>
      </section>

      {/* EMAIL */}
      <section id="email" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center mb-12">
            <div>
              <Eyebrow>Email Agent · Back Office</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-[1.15]">An inbox that sorts itself.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                Email agents work behind the scenes, doing one job every time an email lands. The agent reads it, decides what it is, and acts: junk goes to the trash, client emails go to the client&apos;s folder, invoices go to accounting, new leads go to your CRM. Then it tells you only about the emails that actually need you.
              </p>
              <p className="text-muted-foreground leading-[1.8]">
                It can also draft replies for you to approve, so the routine emails are handled and the important ones get your full attention.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-primary/20">
              <div className="rounded-xl bg-white/5 border border-white/10 p-4 mb-4 flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <div><p className="text-sm font-semibold text-white">New email arrives</p><p className="text-xs text-muted-foreground">The agent starts automatically</p></div>
              </div>
              <div className="rounded-xl bg-primary/10 border border-primary/30 p-4 mb-4 text-center">
                <p className="text-sm font-semibold text-white">AI reads and classifies it</p>
                <p className="text-xs text-muted-foreground">Client · Lead · Vendor · Invoice · Junk</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { Icon: Trash2, t: 'Junk', d: 'Moved to trash' },
                  { Icon: FolderOpen, t: 'Client', d: 'Filed in client folder' },
                  { Icon: UserPlus, t: 'New lead', d: 'Added to your CRM' },
                  { Icon: Bell, t: 'Important', d: 'You get notified' },
                ].map(({ Icon, t, d }) => (
                  <div key={t} className="rounded-xl bg-white/5 border border-white/10 p-3">
                    <div className="flex items-center gap-2 mb-1"><Icon className="w-4 h-4 text-primary" /><p className="text-sm font-semibold text-white">{t}</p></div>
                    <p className="text-xs text-muted-foreground">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <BestFor
            title="Owners buried in email"
            subtitle="If you or your office spend the first hour of every day sorting the inbox, this gives that hour back."
            groups={[
              { label: 'Business type', items: ['B2B', 'B2C'] },
              { label: 'Industries', items: ['Contractors and builders', 'Staffing and recruiting', 'Law firms', 'Agencies', 'Property management', 'E-commerce'] },
            ]}
            replacesTitle="Inbox management"
            replaces={[
              'A virtual assistant sorting and filing email',
              'Manually moving client emails, invoices, and receipts',
              'Missing the one email that actually mattered',
              'Copying new leads from email into your CRM',
            ]}
          />
          <CtaRow />
        </div>
      </section>

      {/* MATRIX */}
      <section className="py-20 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Eyebrow>Which Agent Fits</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">The right agents for your industry.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">Most businesses start with one agent on their busiest channel, then add more once it is running.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-primary/20">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="bg-primary/10 text-left">
                  <th className="px-5 py-4 text-white font-semibold">Industry</th>
                  <th className="px-3 py-4 text-white font-semibold text-center">Type</th>
                  {['Voice', 'Chat', 'Text', 'DM', 'Email'].map((h) => <th key={h} className="px-3 py-4 text-white font-semibold text-center">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {matrix.map((r, i) => (
                  <tr key={r.industry} className={i % 2 ? 'bg-white/[0.02]' : ''}>
                    <td className="px-5 py-4 text-foreground/90">{r.industry}</td>
                    <td className="px-3 py-4 text-center text-xs text-primary">{r.type}</td>
                    {r.marks.map((m, j) => (
                      <td key={j} className="px-3 py-4 text-center">{m ? <Check className="w-4 h-4 text-primary inline" /> : <span className="text-muted-foreground/40">·</span>}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <CtaRow secondaryHref="/services/automated-outreach" secondaryLabel="See Automated Outreach" />
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="py-20 px-6 lg:px-8 relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 beam-bg opacity-60" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-[1.1]">Ready to put an agent on your phones?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-[1.7]">Book a free strategy call. We will look at where your calls, texts, and messages come in and tell you exactly which agent to build first.</p>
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
