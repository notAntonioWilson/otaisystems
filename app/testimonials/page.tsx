import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Check, ArrowRight } from 'lucide-react';
import { CalWidget } from '@/components/cal-widget';
import { Eyebrow, ShotFrame } from '@/components/service-ui';
import { TestimonialVideo } from '@/components/testimonial-video';

export const metadata: Metadata = {
  title: 'Client Results and Testimonials | Michigan Contractors',
  description:
    'Real results from OTAI Systems clients: $125,000+ for Next Level Carpentry from website and campaign leads, automated lead routing for Direct Staff, and outreach campaigns with $57,000 in pipeline.',
  alternates: { canonical: '/testimonials' },
  keywords: ['OTAI Systems reviews', 'AI automation results for contractors', 'contractor website results Michigan', 'AI agency testimonials', 'automated outreach results'],
};

function Stat({ v, l }: { v: string; l: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <p className="text-2xl font-bold gradient-text">{v}</p>
      <p className="text-xs text-muted-foreground leading-snug">{l}</p>
    </div>
  );
}

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="pt-32 pb-12 px-6 lg:px-8">
        <div className="container mx-auto text-center max-w-3xl">
          <Eyebrow>Testimonials · Client Results</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-5">
            <span className="text-white">Contractors growing with AI.</span><br />
            <span className="gradient-text text-glow">In their own words.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-[1.7]">
            Video testimonials and screenshots straight from client dashboards. Lead names and contact details are redacted. Everything else is exactly as it came in.
          </p>
        </div>
      </section>

      {/* VIDEOS */}
      <section className="pb-16 px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <TestimonialVideo src="/videos/testimonial-next-level-carpentry.mp4" poster="/videos/testimonial-next-level-carpentry-poster.webp" name="Joshua Fairchild" company="Next Level Carpentry" />
            <TestimonialVideo src="/videos/testimonial-next-level-carpentry-2.mp4" poster="/videos/testimonial-next-level-carpentry-2-poster.webp" name="Joshua Fairchild" company="Next Level Carpentry" />
            <TestimonialVideo src="/videos/testimonial-direct-staff.mp4" poster="/videos/testimonial-direct-staff-poster.webp" name="Angelo Peruzzi" company="Direct Staff Inc." />
            <TestimonialVideo src="/videos/testimonial-direct-staff-2.mp4" poster="/videos/testimonial-direct-staff-2-poster.webp" name="Angelo Peruzzi" company="Direct Staff Inc." />
            <TestimonialVideo src="/videos/testimonial-direct-staff-3.mp4" poster="/videos/testimonial-direct-staff-3-poster.webp" name="Angelo Peruzzi" company="Direct Staff Inc." />
          </div>
        </div>
      </section>

      {/* NEXT LEVEL */}
      <section id="next-level-carpentry" className="py-16 px-6 lg:px-8 bg-black/20 border-y border-primary/10 scroll-mt-20">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/20 bg-white flex items-center justify-center">
                  <Image src="/images/nextlevel-logo.png" alt="Next Level Carpentry logo" width={48} height={48} className="object-contain w-full h-full p-1" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white leading-tight">Next Level Carpentry</h2>
                  <p className="text-sm text-muted-foreground">Trim carpentry and built-ins · Rockford, Michigan</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                Started with an AI website and SEO. Once traffic was steady, we stacked a chat agent to convert more of it, then outreach to grow total leads. Every quote request is logged and sent to Joshua the second it comes in.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <Stat v="$125K+" l="Revenue from website and campaign leads" />
                <Stat v="40+" l="Leads generated" />
                <Stat v="15+" l="Hire requests" />
                <Stat v="7.3%" l="Click through rate from Google" />
              </div>
              <p className="text-xs uppercase tracking-widest text-primary mb-2">Systems built</p>
              <ul className="space-y-1.5 mb-5">
                {['AI website and SEO', 'Website chat agent', 'Automated outreach', 'Quote request automation'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-white/85"><Check className="w-4 h-4 text-primary" />{t}</li>
                ))}
              </ul>
              <Link href="/services/multi-service#case-study" className="text-sm font-semibold text-primary hover:text-primary/80 inline-flex items-center gap-1">Read the full case study <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="lg:col-span-3 space-y-4">
              <ShotFrame src="/images/proof/systems/nlc-dashboard.webp" alt="Next Level Carpentry results dashboard: $125,000 plus revenue, 15 plus hire requests, 40 plus leads, website and SEO performance" w={905} h={423} label="Next Level · results dashboard" sizes="(max-width: 1024px) 100vw, 720px" />
              <div className="grid sm:grid-cols-2 gap-4">
                <ShotFrame src="/images/proof/systems/nlc-search-console.webp" alt="Google Search Console for Next Level Carpentry: 255 clicks, 3.51K impressions, 7.3% CTR, average position 12.5" w={928} h={329} label="Google Search Console" sizes="(max-width: 640px) 100vw, 360px" />
                <ShotFrame src="/images/proof/systems/nlc-quote-request.webp" alt="Automated new quote request email for Next Level Carpentry" w={832} h={344} label="Automated quote request" sizes="(max-width: 640px) 100vw, 360px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT STAFF */}
      <section id="direct-staff" className="py-16 px-6 lg:px-8 scroll-mt-20">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 lg:order-1 order-2 space-y-4">
              <ShotFrame src="/images/proof/systems/direct-staff-site-desktop.webp" alt="Direct Staff Inc. website built by OTAI Systems with a hire talent and find a job form in the hero" w={859} h={434} label="Direct Staff Inc. website" sizes="(max-width: 1024px) 100vw, 720px" />
              <div className="grid sm:grid-cols-2 gap-4">
                <ShotFrame src="/images/proof/systems/direct-staff-router.webp" alt="Make.com automation that routes Direct Staff website submissions into hiring and job seeker paths" w={470} h={370} label="Lead routing automation" sizes="(max-width: 640px) 100vw, 360px" />
                <ShotFrame src="/images/proof/systems/direct-staff-leads.webp" alt="Direct Staff website leads arriving as branded emails, contact details redacted" w={532} h={657} label="Website leads, redacted" sizes="(max-width: 640px) 100vw, 360px" />
              </div>
            </div>
            <div className="lg:col-span-2 lg:order-2 order-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/20 bg-white flex items-center justify-center">
                  <Image src="/images/logos/direct-staff.png" alt="Direct Staff Inc. logo" width={48} height={48} className="object-contain w-full h-full p-1" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white leading-tight">Direct Staff Inc.</h2>
                  <p className="text-sm text-muted-foreground">Engineering and technical staffing · 30+ years</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-[1.8] mb-5">
                A 30-year staffing firm with a site that did not match its authority. We rebuilt it with a hire talent or find a job form in the hero, then automated the back end: every submission is sorted into hiring requests or job seekers and emailed to the right person, branded and ready to act on.
              </p>
              <p className="text-xs uppercase tracking-widest text-primary mb-2">Systems built</p>
              <ul className="space-y-1.5 mb-5">
                {['AI website built around 30 years of authority', 'Hiring and job seeker intake forms', 'Automated lead routing', 'Branded lead notification emails'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-white/85"><Check className="w-4 h-4 text-primary" />{t}</li>
                ))}
              </ul>
              <Link href="/services/backend-systems" className="text-sm font-semibold text-primary hover:text-primary/80 inline-flex items-center gap-1">See Backend Systems <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUTREACH WALL */}
      <section id="outreach" className="py-16 px-6 lg:px-8 bg-black/20 border-y border-primary/10 scroll-mt-20">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <Eyebrow>Automated Outreach Results</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Pipeline built on autopilot.</h2>
            <p className="text-muted-foreground text-lg leading-[1.7]">Live Instantly dashboards from campaigns run by our n8n outreach engine. AI researches every lead and writes every email.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <ShotFrame src="/images/proof/systems/instantly-57k.webp" alt="Instantly campaign: 4,726 sequences started, 87% open rate, 25 opportunities worth $57,000" w={1280} h={546} label="87% open rate · $57,000 pipeline" sizes="(max-width: 768px) 100vw, 600px" />
            <ShotFrame src="/images/proof/Screenshot_2025-10-14_at_11_00_45_AM.png" alt="Instantly campaign: 3,376 sequences started, 97% open rate, 21 opportunities worth $53,000" w={2150} h={916} label="97% open rate · $53,000 pipeline" sizes="(max-width: 768px) 100vw, 600px" />
            <ShotFrame src="/images/proof/systems/instantly-30k.webp" alt="Instantly campaign: 5,430 sequences started, 71% open rate, 22 opportunities worth $30,000" w={1280} h={545} label="71% open rate · $30,000 pipeline" sizes="(max-width: 768px) 100vw, 600px" />
            <ShotFrame src="/images/proof/systems/n8n-outreach-engine.webp" alt="n8n outreach engine: lead list pull, email qualifier, AI research, AI email writing with rule checks, and send to Instantly" w={1056} h={714} label="n8n · outreach engine" sizes="(max-width: 768px) 100vw, 600px" />
          </div>
          <div className="text-center mt-8">
            <Link href="/services/automated-outreach" className="text-sm font-semibold text-primary hover:text-primary/80 inline-flex items-center gap-1">See how the outreach engine works <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="py-16 px-6 lg:px-8 scroll-mt-20">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-[1.1]">Be the next result on this page.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-[1.7]">Book a free strategy call. We will show you which system would move the needle first for your business.</p>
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
