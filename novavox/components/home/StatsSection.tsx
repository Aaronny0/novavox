import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";

const stats = [
  { value: 350, suffix: "+", label: "Projets livrés", description: "depuis notre création" },
  { value: 98, suffix: "%", label: "Clients satisfaits", description: "taux de satisfaction" },
  { value: 8, suffix: " ans", label: "D'expérience", description: "dans le domaine créatif" },
  { value: 45, suffix: "+", label: "Secteurs servis", description: "dans toute la France" },
];

export default function StatsSection() {
  return (
    <section className="section-padding bg-[#060910] relative overflow-hidden" aria-label="Nos chiffres clés">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #1A6FD4 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }} />

      <div className="container-custom relative">
        <ScrollReveal className="text-center mb-12">
          <span className="badge mb-4 inline-flex">Nos Performances</span>
          <h2 className="text-3xl font-bold">
            Des chiffres qui <span className="gradient-text">parlent d&apos;eux-mêmes</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 100}>
              <div className="card text-center group cursor-default">
                <div className="text-4xl md:text-5xl font-black gradient-text mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-base font-semibold text-white mb-1">{stat.label}</div>
                <div className="text-sm text-[#555F7A]">{stat.description}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
