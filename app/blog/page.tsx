import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { posts } from '@/content/blog';

export const metadata: Metadata = {
  title: 'AI Automation Blog for Contractors',
  description:
    'Plain-English guides on AI agents, automation, and AI systems for contractors and home service businesses across Michigan. Written by the team at OTAI Systems.',
  alternates: { canonical: '/blog' },
};

function formatDate(d: string) {
  return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function BlogIndex() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-12 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 beam-bg" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <span className="inline-block mb-4 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs tracking-widest uppercase px-3 py-1">Blog</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.1]">
            AI systems, <span className="gradient-text">explained straight.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-[1.7]">
            Guides on AI agents, automation, and the systems that run contracting businesses. No hype. Just what works.
          </p>
        </div>
      </section>

      <section className="pb-20 px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl space-y-8">
          {sorted.map((post) => (
            <article key={post.slug} className="glass-card rounded-2xl overflow-hidden border border-primary/20 hover:border-primary/40 transition-colors">
              <div className="grid md:grid-cols-2">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[4/3] md:aspect-auto md:min-h-[320px]">
                  <Image src={post.cover.src} alt={post.cover.alt} fill sizes="(max-width: 768px) 100vw, 512px" className="object-cover" />
                </Link>
                <div className="p-7 md:p-9 flex flex-col">
                  <p className="text-xs text-primary tracking-widest uppercase mb-3">
                    {formatDate(post.date)} · {post.readMinutes} min read
                  </p>
                  <h2 className="text-2xl font-bold text-white mb-4 leading-[1.25]">
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                  </h2>
                  <p className="text-muted-foreground leading-[1.7] mb-6 flex-grow">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
                  >
                    Read the full post <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link href="/#book" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all">
            Book a Strategy Call →
          </Link>
        </div>
      </section>
    </div>
  );
}
