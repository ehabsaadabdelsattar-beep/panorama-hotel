type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p className="mb-3 text-[11px] uppercase tracking-[0.4em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl text-balance md:text-5xl">
        {title}
      </h2>
      <div
        className={`mt-5 gold-divider ${align === "center" ? "mx-auto" : ""}`}
      />
      {description && (
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
