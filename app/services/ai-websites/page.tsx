import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Check,
  Gauge,
  ImageIcon,
  Search,
  PenLine,
  MousePointerClick,
  Mail,
  BellRing,
  Database,
  Workflow,
} from 'lucide-react';
import { CalWidget } from '@/components/cal-widget';
import { BestFor } from '@/components/service-ui';

const SITE_URL = 'https://www.otaisystems.com';

export const metadata: Metadata = {
  title: 'AI Websites & SEO for Contractors',
  description:
    'AI powered websites with SEO, AEO, and GEO built in for Michigan home service contractors. Built to rank, convert, and send every lead straight to your CRM.',
  alternates: { canonical: '/services/ai-websites' },
  keywords: [
    'AI website design for contractors',
    'website and SEO for home service businesses',
    'AI powered website for contractors',
    'SEO for contractors in Michigan',
    'website design Michigan',
    'AEO',
    'GEO',
    'speed to lead',
    'CRM automation',
  ],
};

type Site = { name: string; industry: string; area: string; url: string; img: string; w: number; h: number; note: string; live?: boolean };

const sites: Site[] = [
  { name: 'Next Level Carpentry', industry: 'Trim Carpentry & Built-Ins', area: 'Rockford, MI', url: 'https://www.nextlvlcarpentry.com/', img: '/images/websites/nlc-hero.jpg', w: 1440, h: 900, note: 'Family-first brand, 3-step quote form in the hero, founder page.' },
  { name: 'Are You Washed', industry: 'Pressure Washing', area: 'Macomb County, MI', url: 'https://www.areyouwashed.com/', img: '/images/websites/ayw-hero.jpg', w: 1440, h: 800, note: 'Seasonal hero, before and after slider, review wall, local service areas.' },
  { name: 'Woolfman Lawn Services', industry: 'Lawn Care & Landscaping', area: 'Metro Detroit, MI', url: 'https://www.lawnwoolf.com/', img: '/images/websites/wl-hero.jpg', w: 1440, h: 800, note: 'City route pages for local SEO, text-first quote form, owner story.' },
  { name: 'Direct Staff', industry: 'Engineering & Technical Staffing', area: 'Sterling Heights, MI', url: 'https://www.dirstaff.com/', img: '/images/websites/ds-hero.jpg', w: 1440, h: 1000, note: 'Dual-path form for hiring managers and job seekers, authority positioning.' },
  { name: 'Jennifer Zardus Real Estate', industry: 'Real Estate', area: 'Bloomfield Hills & Birmingham, MI', url: 'https://www.jenniferzardusrealtor.com/', img: '/images/websites/jz-hero.jpg', w: 1440, h: 770, note: 'Personal brand, Google review wall, properties page by price tier.', live: false },
  { name: 'OTAI Marketing', industry: 'Social Media Marketing', area: 'Michigan', url: 'https://www.otaimarketing.com/', img: '/images/websites/om-hero.jpg', w: 1440, h: 860, note: 'Video-led hero, client results, transparent pricing, booking on page.' },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block mb-4 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs tracking-widest uppercase px-3 py-1">
      {children}
    </span>
  );
}

function CtaRow({ secondaryHref, secondaryLabel, align = 'center' }: { secondaryHref?: string; secondaryLabel?: string; align?: 'center' | 'left' }) {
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

function BrowserFrame({ src, alt, w, h, domain, sizes, priority = false }: { src: string; alt: string; w: number; h: number; domain: string; sizes: string; priority?: boolean }) {
  return (
    <div className="rounded-xl overflow-hidden border border-primary/20 bg-[#0d0d14] shadow-2xl">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 bg-white/[0.03]">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 flex-1 truncate rounded bg-white/5 px-2 py-0.5 text-[11px] text-muted-foreground">{domain}</span>
      </div>
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} className="w-full h-auto block" />
    </div>
  );
}

const domainOf = (url: string) => url.replace('https://', '').replace(/\/$/, '');

export default function AiWebsitesPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Websites & SEO',
    serviceType: 'Website design, SEO, AEO, and GEO',
    description: metadata.description,
    url: `${SITE_URL}/services/ai-websites`,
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
              <Eyebrow>AI Websites · SEO · AEO · GEO</Eyebrow>
              <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-[1.1]">
                <span className="text-white">AI websites built to rank</span>
                <br />
                <span className="gradient-text">and convert from day one.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-[1.7] max-w-xl">
                We build fast, SEO optimized websites for home service contractors across Michigan. Every site has a lead form where it matters, answers every lead instantly, and sends it straight into your CRM. One-off build or fully managed with ongoing SEO.
              </p>
              <ul className="space-y-2 mb-8">
                {['SEO, AEO, and GEO built into every page', 'Conversion layout proven across our client sites', 'Instant speed to lead on every form submission'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" /> {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 hover:glow-accent-sm transition-all text-center">
                  Book a Strategy Call →
                </a>
                <a href="#portfolio" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all text-center">
                  See Sites We Built
                </a>
              </div>
            </div>
            <div className="relative">
              <BrowserFrame src="/images/websites/nlc-hero.jpg" alt="Next Level Carpentry website built by OTAI Systems with an info-left, form-right hero" w={1440} h={900} domain="nextlvlcarpentry.com" sizes="(max-width: 1024px) 100vw, 600px" priority />
              <div className="hidden md:block absolute -bottom-8 -left-8 w-1/2">
                <BrowserFrame src="/images/websites/wl-hero.jpg" alt="Woolfman Lawn Services website built by OTAI Systems" w={1440} h={800} domain="lawnwoolf.com" sizes="300px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEST FOR */}
      <section className="py-16 px-6 lg:px-8">
        <div className="container mx-auto">
          <BestFor
            title="Home service contractors"
            subtitle="Every AI website we build is designed for contractors who need homeowners in their area to find them, trust them, and book them."
            groups={[
              { label: 'Business type', items: ['B2C', 'Local service businesses'] },
              { label: 'Trades', items: ['Painters', 'Roofers', 'HVAC', 'Plumbers', 'Electricians', 'Landscapers', 'Pressure washing', 'Carpenters', 'Remodelers', 'Builders'] },
            ]}
            replacesTitle="Your web designer and SEO agency"
            replaces={[
              'A web designer or agency building a template site',
              'A separate SEO agency charging every month to get you found',
              'Copying form leads into your CRM by hand',
              'Slow replies to website inquiries',
              'Paying for a site that looks nice but never ranks or converts',
            ]}
          />
        </div>
      </section>


      <section id="portfolio" className="py-20 px-6 lg:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Live Client Sites</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Real sites. Real businesses.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">Every site below was designed, built, and optimized by OTAI Systems. Click through and see them live.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sites.map((s) => (
              <div key={s.url} className="glass-card rounded-2xl p-4 flex flex-col group hover:border-primary/40 transition-all duration-300">
                {s.live === false ? (
                  <BrowserFrame src={s.img} alt={`${s.name} website built by OTAI Systems`} w={s.w} h={s.h} domain={domainOf(s.url)} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px" />
                ) : (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${s.name} live site`}>
                    <BrowserFrame src={s.img} alt={`${s.name} website built by OTAI Systems`} w={s.w} h={s.h} domain={domainOf(s.url)} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px" />
                  </a>
                )}
                <div className="px-2 pt-5 pb-2 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-lg font-bold text-white">{s.name}</h3>
                  </div>
                  <p className="text-xs text-primary tracking-wide uppercase mb-3">{s.industry} · {s.area}</p>
                  <p className="text-sm text-muted-foreground leading-[1.7] mb-5 flex-grow">{s.note}</p>
                  {s.live !== false && (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
                      Visit live site <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="#blueprint" secondaryLabel="How we build them" />
        </div>
      </section>

      {/* BLUEPRINT */}
      <section id="blueprint" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <Eyebrow>The Blueprint</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-[1.15]">Every site follows a layout built to convert.</h2>
              <p className="text-muted-foreground leading-[1.8] mb-6">
                We have spent years building websites and learning what turns a visitor into a booked job. Every site we build starts from the same proven structure, then gets tailored to your business. You get a site that converts right off the rip, not one you have to fix six months later.
              </p>
              <div className="space-y-5">
                {[
                  { t: 'Info on the left, form on the right', d: 'The hero tells visitors what you do and where you do it. The form sits right next to it, so a homeowner who already knows they want you can submit in seconds.' },
                  { t: 'Proof, info, proof, info, proof', d: 'Below the hero, every section alternates between proof (reviews, project photos, results) and information (services, process, service areas). Each piece of info is backed up right away.' },
                  { t: 'The right tabs, nothing extra', d: 'Services, Testimonials, Book Now, and FAQ. Clear navigation so people find what they need and take action, not wander.' },
                  { t: 'A button in every section', d: 'Whenever a visitor is ready, the next step is right in front of them. No scrolling back to the top to find a contact link.' },
                ].map((item, i) => (
                  <div key={item.t} className="flex gap-4">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">{i + 1}</span>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.t}</h3>
                      <p className="text-sm text-muted-foreground leading-[1.7]">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <CtaRow align="left" />
            </div>

            {/* Wireframe */}
            <div className="glass-card rounded-2xl p-5 border border-primary/20">
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-2.5 mb-3">
                <span className="text-xs font-bold text-white">Your Logo</span>
                <div className="flex gap-3 text-[11px] text-muted-foreground">
                  <span>Services</span><span>Testimonials</span><span>FAQ</span>
                  <span className="rounded bg-primary px-2 text-white">Book Now</span>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-3 mb-3">
                <div className="col-span-3 rounded-lg bg-primary/10 border border-primary/20 p-4">
                  <p className="text-[11px] uppercase tracking-widest text-primary mb-2">Hero · Info</p>
                  <div className="h-3 w-4/5 rounded bg-white/30 mb-2" />
                  <div className="h-3 w-3/5 rounded bg-white/30 mb-3" />
                  <div className="h-2 w-full rounded bg-white/10 mb-1.5" />
                  <div className="h-2 w-5/6 rounded bg-white/10 mb-3" />
                  <p className="text-[10px] text-muted-foreground">Service + service area</p>
                </div>
                <div className="col-span-2 rounded-lg bg-white/5 border border-white/10 p-3">
                  <p className="text-[11px] uppercase tracking-widest text-primary mb-2">Form</p>
                  {[0, 1, 2].map((i) => <div key={i} className="h-3 rounded bg-white/10 mb-2" />)}
                  <div className="h-4 rounded bg-primary/70" />
                </div>
              </div>
              {[
                { l: 'Proof', d: 'Reviews · project photos · results' },
                { l: 'Info', d: 'Services you offer' },
                { l: 'Proof', d: 'Before and after · testimonials' },
                { l: 'Info', d: 'Process · service areas' },
                { l: 'Proof', d: 'Google reviews · client wins' },
                { l: 'Info', d: 'FAQ' },
              ].map((r, i) => (
                <div key={i} className={`flex items-center justify-between rounded-lg px-4 py-2.5 mb-2 border ${r.l === 'Proof' ? 'bg-primary/10 border-primary/25' : 'bg-white/5 border-white/10'}`}>
                  <span className={`text-xs font-semibold ${r.l === 'Proof' ? 'text-primary' : 'text-white'}`}>{r.l}</span>
                  <span className="text-[11px] text-muted-foreground">{r.d}</span>
                  <span className="text-[10px] rounded bg-primary/80 px-2 py-0.5 text-white">Button</span>
                </div>
              ))}
              <div className="rounded-lg bg-primary/20 border border-primary/40 px-4 py-3 text-center text-xs font-semibold text-white">Book Now · Form · Contact</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION BY SECTION */}
      <section className="py-20 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Section by Section</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">The blueprint, on a real site.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">Here is how that structure shows up on sites we have built for home service contractors.</p>
          </div>
          <div className="space-y-16 max-w-5xl mx-auto">
            {[
              { tag: 'Hero', title: 'Info left. Quote form right.', body: 'Woolfman Lawn Services leads with exactly what they do and where: lawn care and landscaping in Detroit. The free estimate form sits on the right, with buttons to call, see services, or see the work, so every visitor has a next step without scrolling.', img: '/images/websites/wl-hero.jpg', w: 1440, h: 800, domain: 'lawnwoolf.com', alt: 'Woolfman Lawn Services website hero with info on the left and estimate form on the right' },
              { tag: 'Proof', title: 'Reviews right where doubt shows up.', body: 'A wall of five-star Google and Angi reviews comes right after the services, so every claim is backed up by real neighbors before the visitor has a reason to leave.', img: '/images/websites/ayw-reviews.jpg', w: 1440, h: 640, domain: 'areyouwashed.com', alt: 'Customer review section on a contractor website built by OTAI Systems' },
              { tag: 'Info', title: 'Service areas that rank in every city you work.', body: 'Woolfman Lawn Services has a page for every city on their routes, with zip codes and services for each. That is local SEO doing its job: showing up when someone in Southfield or Warren searches for lawn care.', img: '/images/websites/wl-areas.jpg', w: 1440, h: 660, domain: 'lawnwoolf.com', alt: 'Service area section with city pages for local SEO on a lawn care website' },
            ].map((s, i) => (
              <div key={s.title} className={`grid md:grid-cols-5 gap-8 items-center ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <div className="md:col-span-3">
                  <BrowserFrame src={s.img} alt={s.alt} w={s.w} h={s.h} domain={s.domain} sizes="(max-width: 768px) 100vw, 600px" />
                </div>
                <div className="md:col-span-2">
                  <span className="text-xs font-semibold tracking-widest uppercase text-primary">{s.tag}</span>
                  <h3 className="text-2xl font-bold text-white mt-2 mb-3 leading-[1.25]">{s.title}</h3>
                  <p className="text-muted-foreground leading-[1.8]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="#seo" secondaryLabel="How we get you found" />
        </div>
      </section>

      {/* SEO AEO GEO */}
      <section id="seo" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>SEO · AEO · GEO</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Found on Google. Cited by AI.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">
              People find contractors three ways now: Google search, Google's AI answers, and AI assistants like ChatGPT. We build every site for all three.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { t: 'SEO', s: 'Search Engine Optimization', d: 'We research the keywords and longtail keywords homeowners in your area actually search for your trade, then build them into your titles, headings, pages, and schema. Plus city pages, fast load times, and a site Google can read.' },
              { t: 'AEO', s: 'Answer Engine Optimization', d: 'Google AI Overviews and voice search pull direct answers. We structure your services, pricing questions, and FAQs so your business is the answer that gets shown.' },
              { t: 'GEO', s: 'Generative Engine Optimization', d: 'ChatGPT, Claude, Gemini, and Perplexity recommend businesses they can understand. We add llms.txt, clean structured data, and server-rendered content so AI assistants can read your site and cite you.' },
            ].map((c) => (
              <div key={c.t} className="glass-card rounded-2xl p-7">
                <p className="text-4xl font-bold gradient-text mb-1">{c.t}</p>
                <p className="text-xs uppercase tracking-widest text-primary mb-4">{c.s}</p>
                <p className="text-sm text-muted-foreground leading-[1.8]">{c.d}</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">What is high quality traffic?</h3>
            <p className="text-muted-foreground leading-[1.8]">
              Traffic from people <span className="text-white font-semibold">in your area</span>, <span className="text-white font-semibold">looking for your services</span>, who found you through <span className="text-white font-semibold">the keywords that matter most in your industry</span>. Not random clicks. Homeowners ready to hire. That is what we build into every site.
            </p>
          </div>
          <CtaRow />
        </div>
      </section>

      {/* AI */}
      <section className="py-20 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Built With AI</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">How we use AI to build a better site.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">AI lets us build faster and sharper than a traditional agency, without cutting corners on quality.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: Gauge, t: 'Speed optimization', d: 'Compressed images, lazy loading, and lean code so your site loads fast on a phone in a driveway. Speed is a ranking factor and a conversion factor.' },
              { Icon: ImageIcon, t: 'High quality images', d: 'AI image generation and enhancement fills the gaps when you do not have the perfect photo, so every section looks professional.' },
              { Icon: Search, t: 'SEO research', d: 'AI-assisted keyword and longtail research for your trade and every city you serve, written into each page instead of stuffed in.' },
              { Icon: PenLine, t: 'Conversion copy', d: 'Clear, direct copy written in your voice and built around what makes homeowners pick up the phone.' },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="glass-card rounded-2xl p-6">
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7]">{d}</p>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="#foundation" secondaryLabel="What happens after the form" />
        </div>
      </section>

      {/* FOUNDATION */}
      <section id="foundation" className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10 scroll-mt-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>The Foundation</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Your website is the foundation.</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-[1.7]">
              The form on your site is where the money starts. When someone submits it, they get an answer instantly, your team gets notified, and the lead lands in your CRM so the sales process starts right away. Want the follow up automated too? We build that on top.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-16">
            {[
              { Icon: MousePointerClick, t: 'Form submitted', d: 'A homeowner fills out the form on your site.' },
              { Icon: Mail, t: 'Instant reply', d: 'They get an email back in seconds. Speed to lead.' },
              { Icon: BellRing, t: 'Team notified', d: 'You and your team get the lead details right away.' },
              { Icon: Database, t: 'Logged in your CRM', d: 'Every lead is saved so nothing slips through.' },
              { Icon: Workflow, t: 'Automated follow up', d: 'Optional: follow ups and the sales process run on their own.' },
            ].map(({ Icon, t, d }, i) => (
              <div key={t} className="relative glass-card rounded-2xl p-5 text-center">
                <div className="w-11 h-11 mx-auto rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xs text-primary font-semibold mb-1">Step {i + 1}</p>
                <h3 className="text-white font-bold mb-1">{t}</h3>
                <p className="text-xs text-muted-foreground leading-[1.6]">{d}</p>
              </div>
            ))}
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">Form automations we built for our clients.</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: 'Direct Staff', d: 'Every submission is routed by intent. Companies hiring and candidates looking for work each get their own instant email sequence, and the team is notified.', img: '/images/websites/auto-direct-staff.png', w: 982, h: 772 },
              { name: 'Next Level Carpentry', d: 'Quote requests and job applications are logged in Airtable and trigger instant emails to the person who applied and to the team.', img: '/images/websites/auto-nlc.png', w: 1350, h: 750 },
              { name: 'Jennifer Zardus Real Estate', d: 'Every inquiry gets an instant reply, and the lead goes straight to Jennifer so she can follow up the same day.', img: '/images/websites/auto-jz.png', w: 1888, h: 578 },
              { name: 'Woolfman Lawn Services', d: 'Form submitted, lead cleaned up, added to the Airtable CRM, customer emailed, and owner notified. All in seconds.', img: '/images/websites/auto-woolfman.png', w: 2364, h: 380 },
            ].map((a) => (
              <div key={a.name} className="glass-card rounded-2xl p-5 flex flex-col">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 mb-5 flex items-center justify-center min-h-[180px]">
                  <Image src={a.img} alt={`${a.name} website form automation workflow built by OTAI Systems`} width={a.w} height={a.h} sizes="(max-width: 768px) 100vw, 560px" className="w-full h-auto rounded-lg" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{a.name}</h4>
                <p className="text-sm text-muted-foreground leading-[1.7]">{a.d}</p>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="/services/backend-systems" secondaryLabel="See Backend Systems" />
        </div>
      </section>

      {/* TAILORED */}
      <section className="py-20 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Tailored to You</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Same blueprint. Built around your business.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-[1.7]">
              The structure converts. The tailoring is what makes a homeowner feel like they found the right company. We build around who you are and who you are up against.
            </p>
          </div>
          <div className="space-y-16 max-w-5xl mx-auto">
            {[
              { tag: 'Personal company', name: 'Next Level Carpentry', title: 'Family first. Founder second.', body: 'Next Level is a family-run carpentry business, so the whole site is built to feel personal. A "Built by the Fairchild family" story, a Meet the Founder button right in the hero, and family-owned stats front and center. Homeowners are letting this crew into their home, and the site makes them feel like they already know them.', img: '/images/websites/nlc-family.jpg', w: 1440, h: 920, domain: 'nextlvlcarpentry.com', points: ['Founder page and family story', 'Meet the Founder in the hero', 'Reliable, honest, clean values up front'] },
              { tag: 'Real estate', name: 'Jennifer Zardus Real Estate', title: 'Proof she has worked your market.', body: 'For a realtor, the question is "has she sold homes like mine?" So instead of a generic testimonials page, Jennifer has a Properties page that breaks her sold homes into five price tiers, from $50,000 starter homes to $2.8M+ luxury listings. Buyers and sellers see right away that she has worked in their market.', img: '/images/websites/jz-why.jpg', w: 1440, h: 740, domain: 'jenniferzardusrealtor.com', points: ['Sold homes shown in 5 price tiers', '36 years of local experience told in her voice', 'Google review wall with a direct review link'] },
              { tag: 'Competitive industry', name: 'Direct Staff', title: 'Built to stand next to the biggest firms.', body: 'Direct Staff competes with large national staffing companies. The site positions them as the established leader: a 30-year anniversary seal, authority-driven copy, deep industry pages, and a dual-path form for companies hiring and engineers looking for work. They show up looking every bit as big as the firms they are up against.', img: '/images/websites/ds-authority.jpg', w: 1440, h: 600, domain: 'dirstaff.com', points: ['30-year authority positioning', 'Separate paths for hiring and job seekers', 'Industry pages that prove specialization'] },
              { tag: 'Seasonal business', name: 'Are You Washed', title: 'A site that changes with the seasons.', body: 'Pressure washing is seasonal, so the site is too. The hero and featured services change with the time of year, from spring and fall clean ups to deck, concrete, and gutter cleaning. Homeowners in Macomb always land on the service they need right now, with the quote form right next to it.', img: '/images/websites/ayw-hero.jpg', w: 1440, h: 800, domain: 'areyouwashed.com', points: ['Hero and services updated by season', 'Before and after slider with real local jobs', 'Family-owned story and 1,000+ properties served'] },
              { tag: 'Growing business', name: 'Woolfman Lawn Services', title: 'Built to grow with the owner.', body: 'Keonte is 21 and building Woolfman Lawn Services from the ground up, so his site was built to grow with him. Services marked coming soon switch on as he adds equipment and crew, new city route pages go up as he expands, and his story is front and center so homeowners know exactly who is showing up.', img: '/images/websites/wl-owner.jpg', w: 1440, h: 740, domain: 'lawnwoolf.com', points: ['Coming soon services that go live as he grows', 'City route pages added as routes expand', 'Owner story: the man behind every cut'] },
            ].map((s, i) => (
              <div key={s.name} className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <BrowserFrame src={s.img} alt={`${s.name} website tailored by OTAI Systems`} w={s.w} h={s.h} domain={s.domain} sizes="(max-width: 768px) 100vw, 520px" />
                <div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-primary">{s.tag} · {s.name}</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4 leading-[1.2]">{s.title}</h3>
                  <p className="text-muted-foreground leading-[1.8] mb-5">{s.body}</p>
                  <ul className="space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-foreground/80">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <CtaRow secondaryHref="#portfolio" secondaryLabel="See all client sites" />
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="py-20 px-6 lg:px-8 bg-card/20 border-y border-primary/10">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>What You Get</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Build it once, or let us run it.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
            {[
              { t: 'One-off build', d: 'We build your site with the full blueprint, SEO, and form automation, launch it, and hand you the keys.', items: ['Custom design, no templates', 'Keywords and longtails for your trade and area', 'Lead form with instant email reply', 'Mobile first and built for speed', 'Google Business Profile ready'] },
              { t: 'Built and managed', d: 'Everything in the build, plus we keep running it. Ongoing SEO, updates, and new pages as you grow.', items: ['Everything in the one-off build', 'Ongoing SEO and keyword expansion', 'New service and city pages', 'Monthly updates and performance checks', 'CRM and follow up automation add-ons'] },
            ].map((c, i) => (
              <div key={c.t} className={`rounded-2xl p-8 border ${i === 1 ? 'border-primary/50 bg-primary/5 glow-accent-sm' : 'glass-card border-primary/20'}`}>
                <h3 className="text-2xl font-bold text-white mb-2">{c.t}</h3>
                <p className="text-sm text-muted-foreground leading-[1.7] mb-6">{c.d}</p>
                <ul className="space-y-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-foreground/85">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <CtaRow />
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="py-20 px-6 lg:px-8 relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 beam-bg opacity-60" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-[1.1]">Ready for a site that works as hard as you do?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-[1.7]">
              Book a free strategy call. We will look at your current site, your market, and your competitors, and tell you exactly what we would build.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="bg-card border border-primary/30 rounded-2xl p-6 glow-accent-sm">
              <CalWidget height="650px" />
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            Want to see more first? <Link href="/blog/ai-agents-vs-automation-vs-llms" className="text-primary hover:text-primary/80 underline underline-offset-4">Read: AI Agents vs. Automation vs. LLMs</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
