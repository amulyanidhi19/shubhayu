import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
  className = "",
}: Props) {
  return (
    <div
      className={`${align === "center" ? "text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={`mb-4 flex items-center gap-3 ${
              align === "center" ? "justify-center" : ""
            }`}
          >
            <span className="h-px w-8 bg-gold/60" />
            <span className="text-xs font-medium uppercase tracking-[0.28em] text-gold">
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2 className="max-w-3xl font-serif text-3xl font-medium leading-[1.12] tracking-tightish text-cream sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
