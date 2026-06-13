import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  id?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  id,
  badge,
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div
      id={id}
      className={`mb-12 md:mb-16 max-w-3xl ${centered ? "mx-auto text-center" : "text-left"}`}
    >
      {badge && (
        <ScrollReveal delay={0.1}>
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wider text-teal dark:text-teal-light uppercase rounded-full bg-teal/10 dark:bg-teal/20 border border-teal/20">
            {badge}
          </span>
        </ScrollReveal>
      )}
      <ScrollReveal delay={0.2}>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-navy dark:text-foreground tracking-tight leading-tight">
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.3}>
          <p className="mt-4 text-lg md:text-xl text-navy-light dark:text-navy-light font-body leading-relaxed">
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
