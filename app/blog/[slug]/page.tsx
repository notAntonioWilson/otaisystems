import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { posts, getPost, type BlogBlock } from '@/content/blog';

const SITE_URL = 'https://www.otaisystems.com';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.seoTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
      images: [{ url: `${SITE_URL}${post.cover.src}`, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [`${SITE_URL}${post.cover.src}`] },
  };
}

function formatDate(d: string) {
  return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4 leading-[1.2]">{block.text}</h2>;
    case 'h3':
      return <h3 className="text-xl font-bold text-white mt-8 mb-3">{block.text}</h3>;
    case 'p':
      return <p className="text-muted-foreground text-lg leading-[1.8] mb-5">{block.text}</p>;
    case 'ul':
      return (
        <ul className="space-y-3 mb-6">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-lg text-muted-foreground leading-[1.7]">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-3" />
              {item}
            </li>
          ))}
        </ul>
      );
    case 'callout':
      return (
        <div className="my-8 rounded-xl border border-primary/30 bg-primary/5 p-6">
          <p className="text-white/90 text-base leading-[1.8]">{block.text}</p>
        </div>
      );
    case 'gallery':
      return (
        <div className="my-10 grid grid-cols-2 gap-3 sm:gap-4">
          {block.images.map((img) => (
            <Image key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width: 640px) 50vw, 360px" className="rounded-2xl border border-primary/20 w-full h-auto" />
          ))}
        </div>
      );
    case 'pull':
      return (
        <blockquote className="my-10 border-l-4 border-primary pl-6 py-2">
          <p className="text-2xl md:text-3xl font-bold text-white leading-[1.3]">{block.text}</p>
        </blockquote>
      );
    case 'table':
      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-primary/20">
          <table className="w-full text-left text-sm md:text-base">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-primary/10">
              <tr>{block.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold text-white">{h}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((r) => (
                <tr key={r[0]} className="border-t border-white/10">
                  <th scope="row" className="px-4 py-3 font-semibold text-white align-top sm:whitespace-nowrap">{r[0]}</th>
                  {r.slice(1).map((c, j) => <td key={j} className="px-4 py-3 text-muted-foreground leading-[1.7]">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'cta':
      return (
        <div className="my-10 flex justify-center">
          <Link href={block.href} className="px-8 py-4 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 hover:glow-accent-sm transition-all">{block.label} →</Link>
        </div>
      );
    case 'img':
      return (
        <figure className="my-10 flex justify-center">
          <div className={block.width > block.height ? 'w-full' : 'w-full max-w-sm'}>
            <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes={block.width > block.height ? '(max-width: 768px) 100vw, 768px' : '(max-width: 640px) 100vw, 384px'} className="rounded-2xl border border-primary/20 w-full h-auto" />
            {block.caption && <figcaption className="text-sm text-muted-foreground text-center mt-3">{block.caption}</figcaption>}
          </div>
        </figure>
      );
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.cover.src}`,
    datePublished: post.date,
    dateModified: post.updated,
    author: { '@type': 'Person', name: post.author, url: `${SITE_URL}/about`, ...(post.authorTitle ? { jobTitle: post.authorTitle } : {}) },
    ...(post.tag ? { articleSection: post.tag } : {}),
    about: post.keywords.slice(0, 6).map((k) => ({ '@type': 'Thing', name: k })),
    publisher: { '@type': 'Organization', name: 'OTAI Systems', logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` } },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.keywords.join(', '),
  };

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article>
        <header className="relative pt-32 pb-10 px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 beam-bg" />
          <div className="container mx-auto relative z-10 max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" /> All posts
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-[1.15]">{post.title}</h1>
            {post.tag && <span className="inline-block mb-4 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">{post.tag}</span>}
            <p className="text-sm text-muted-foreground">
              By <Link href="/about" className="text-white hover:text-primary">{post.author}</Link>{post.authorTitle ? `, ${post.authorTitle}` : ''} · {formatDate(post.date)} · {post.readMinutes} min read
            </p>
          </div>
        </header>

        <div className="px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            {post.cover.height > post.cover.width ? (
              <div className="mx-auto w-full max-w-md rounded-2xl overflow-hidden border border-primary/20 glow-accent-sm">
                <Image src={post.cover.src} alt={post.cover.alt} width={post.cover.width} height={post.cover.height} priority sizes="(max-width: 640px) 100vw, 448px" className="w-full h-auto" />
              </div>
            ) : (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-primary/20 glow-accent-sm">
                <Image src={post.cover.src} alt={post.cover.alt} fill priority sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
              </div>
            )}
          </div>
        </div>

        <div className="px-6 lg:px-8 py-12">
          <div className="container mx-auto max-w-3xl">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            {!post.body.some((b) => b.type === 'cta') && (
            <div className="my-12 rounded-2xl border border-primary/30 bg-card/50 p-8 text-center glow-accent-sm">
              <h2 className="text-2xl font-bold text-white mb-3">Want this built for your business?</h2>
              <p className="text-muted-foreground mb-6">We will map out exactly which agents and systems to build first.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/#book" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors">
                  Book a Strategy Call →
                </Link>
                <Link href="/services" className="px-6 py-3 rounded-lg border border-primary/30 text-sm font-semibold text-white hover:border-primary/60 hover:bg-primary/5 transition-all inline-flex items-center justify-center gap-2">
                  See our services <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            )}

          </div>
        </div>
      </article>
    </div>
  );
}
