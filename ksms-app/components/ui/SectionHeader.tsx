interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center" : ""}`}>
      {label && (
        <div className={`flex items-center gap-2 mb-4 ${centered ? "justify-center" : ""}`}>
          <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
          <span className="section-label">{label}</span>
          <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
        </div>
      )}
      <h2
        className={`section-title mb-4 ${
          light ? "text-white" : "text-navy-900"
        } ${centered ? "mx-auto" : ""}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`section-subtitle max-w-2xl ${
            light ? "text-white/70" : "text-navy-700/65"
          } ${centered ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
