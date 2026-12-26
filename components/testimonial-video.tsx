type Props = { src: string; poster: string; name: string; company: string; label?: string };

export function TestimonialVideo({ src, poster, name, company, label }: Props) {
  return (
    <figure className="glass-card rounded-2xl p-2 border border-primary/25">
      <div className="relative w-full overflow-hidden rounded-xl bg-black" style={{ aspectRatio: '9/16' }}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="none"
          aria-label={label || `${name}, ${company} testimonial`}
        />
      </div>
      <figcaption className="px-2 pt-3 pb-1">
        <p className="text-sm font-semibold text-white">{name}</p>
        <p className="text-xs text-muted-foreground">{company}</p>
      </figcaption>
    </figure>
  );
}
