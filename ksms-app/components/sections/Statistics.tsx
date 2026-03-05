import { statistics } from "@/data/statistics";
import StatCounter from "@/components/ui/StatCounter";

export default function Statistics() {
  return (
    <section className="section-padding bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 relative overflow-hidden">
      {/* Gold accent border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" aria-hidden="true" />

      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none opacity-30" aria-hidden="true">
        <div className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(200,149,31,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container-max relative">
        <div className="text-center mb-14">
          <p className="section-label text-gold-400 justify-center mb-4">
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
            Our Track Record
            <span className="w-8 h-0.5 bg-gold-gradient rounded-full" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-semibold mb-4">
            Numbers That Tell Our Story
          </h2>
          <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
            Decades of dedication to academic excellence, sports achievement, and community building.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statistics.map((stat, i) => (
            <StatCounter key={stat.id} stat={stat} delay={i * 0.15} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient opacity-50" aria-hidden="true" />
    </section>
  );
}
