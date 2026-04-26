import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignClass} mb-14 sm:mb-16`}>
      <Reveal>
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent-500 to-violet-glow" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="h2 mt-4">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="lead mt-5">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
