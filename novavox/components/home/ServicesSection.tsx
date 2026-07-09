import Link from "next/link";
import { ArrowRight, Palette, Globe, Printer, CalendarDays, Smartphone, TrendingUp } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const services = [
  {
    Icon: Palette,
    title: "Identité Visuelle",
    description: "Logo, charte graphique, typographie — nous créons une identité de marque cohérente et mémorable qui vous distingue.",
    color: "#1A6FD4",
    tags: ["Logo", "Charte Graphique", "Branding"],
    href: "/services#identite",
  },
  {
    Icon: Globe,
    title: "Création Web",
    description: "Sites vitrine, e-commerce, applications web — des expériences digitales performantes et esthétiques.",
    color: "#00C8E0",
    tags: ["Site Web", "E-commerce", "UX/UI"],
    href: "/services#web",
  },
  {
    Icon: Printer,
    title: "Design Print",
    description: "Flyers, affiches, brochures, cartes de visite — des supports print qui renforcent votre communication.",
    color: "#1565C0",
    tags: ["Flyers", "Affiches", "Brochures"],
    href: "/services#print",
  },
  {
    Icon: CalendarDays,
    title: "Événementiel",
    description: "Stands, signalétique, kakémonos, roll-ups — une présence impactante pour vos événements.",
    color: "#7C3AED",
    tags: ["Stands", "Signalétique", "Roll-up"],
    href: "/services#evenementiel",
  },
  {
    Icon: Smartphone,
    title: "Applications Mobile",
    description: "Applications iOS et Android intuitives avec des interfaces soignées pour vos utilisateurs.",
    color: "#059669",
    tags: ["iOS", "Android", "UI Design"],
    href: "/services#mobile",
  },
  {
    Icon: TrendingUp,
    title: "Stratégie Digitale",
    description: "Réseaux sociaux, contenus visuels, campagnes — une stratégie créative pour booster votre visibilité.",
    color: "#DC2626",
    tags: ["Social Media", "Contenu", "Campagnes"],
    href: "/services#digital",
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding" id="services" aria-label="Nos services">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-14">
          <span className="badge mb-4 inline-flex">Nos Expertises</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Des services <span className="gradient-text">créatifs complets</span>
          </h2>
          <p className="text-[#A8B8D8] max-w-2xl mx-auto text-base leading-relaxed">
            De la conception graphique au développement digital, nous couvrons l&apos;ensemble 
            de vos besoins créatifs avec expertise et passion.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 80}>
              <Link href={service.href} className="card group h-full flex flex-col no-underline">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${service.color}20`, color: service.color }}
                >
                  <service.Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-[#555F7A] text-sm leading-relaxed flex-1">{service.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-full bg-[rgba(26,111,212,0.1)] text-[#A8B8D8] border border-[rgba(26,111,212,0.15)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div
                  className="flex items-center gap-1 mt-4 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0"
                  style={{ color: service.color }}
                >
                  En savoir plus <ArrowRight size={14} />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services" className="btn-primary !inline-flex">
            Découvrir tous nos services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
