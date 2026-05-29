type Props = {
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function PageHero({ image, eyebrow, title, subtitle }: Props) {
  return (
    <section className="relative flex h-[70vh] min-h-[480px] items-center justify-center overflow-hidden">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover animate-zoom-slow"
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white animate-fade-up">
        {eyebrow && (
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-5xl leading-tight text-balance md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-xl text-base text-white/80 md:text-lg">
            {subtitle}
          </p>
        )}
        <div className="mx-auto mt-8 gold-divider" />
      </div>
    </section>
  );
}
