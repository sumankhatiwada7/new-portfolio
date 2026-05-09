interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignmentClass =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  return (
    <div className={alignmentClass}>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold/90">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-cornsilk sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-cornsilk/80 sm:text-lg">
        {description}
      </p>
    </div>
  );
}
