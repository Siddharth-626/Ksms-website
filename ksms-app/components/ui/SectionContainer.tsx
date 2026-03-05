import { ReactNode } from "react";

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "navy" | "cream" | "parchment";
}

export default function SectionContainer({
  children,
  className = "",
  id,
  variant = "default",
}: SectionContainerProps) {
  const bgMap = {
    default: "bg-cream",
    navy: "bg-navy-gradient text-white",
    cream: "bg-cream",
    parchment: "bg-parchment",
  };

  return (
    <section id={id} className={`section-padding ${bgMap[variant]} ${className}`}>
      <div className="container-max">{children}</div>
    </section>
  );
}
