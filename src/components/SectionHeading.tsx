import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <Reveal>
        <div className="eyebrow">{eyebrow}</div>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tightest sm:text-5xl md:text-6xl">
          {title}
        </h1>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-ash sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
