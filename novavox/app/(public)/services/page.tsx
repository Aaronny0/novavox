import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Palette, Globe, Printer, CalendarDays, Smartphone, TrendingUp, Clock, DollarSign } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Nos Services — Design Graphique, Web, Print & Mobile",
  description:
    "Découvrez l'ensemble des prestations NOVAVOX : identité visuelle, création de sites web, design print, événementiel, applications mobile et stratégie digitale.",
  alternates: { canonical: "https://novavox.fr/services" },
};

const services = [
  {
    id: "identite",
    Icon: Palette,
    title: "Identité Visuelle",
    subtitle: "Marquez les esprits",
    description: "Votre marque mérite une identité forte et cohérente. Nous créons des systèmes visuels complets qui reflètent vos valeurs et vous démarquent de la concurrence.",
    features: ["Logo & déclinaisons", "Charte graphique complète", "Typographie & couleurs", "Papeterie & cartes de visite", "Templates réseaux sociaux", "Guide d'utilisation"],
    price: "À partir de 890€",
    duration: "5–10 jours",
    color: "#1A6FD4",
    gradient: "from-[#1A6FD4]/20 to-transparent",
  },
  {
    id: "web",
    Icon: Globe,
    title: "Création Web",
    subtitle: "Votre vitrine digitale",
    description: "Des sites web rapides, accessibles et esthétiquement parfaits. Du site vitrine à la boutique en ligne complexe, nous maîtrisons l'ensemble de la chaîne de valeur.",
    features: ["Design UI/UX sur-mesure", "Développement Next.js/React", "Optimisation SEO", "Responsive Mobile-first", "Performance PageSpeed ≥ 95", "Formation CMS incluse"],
    price: "À partir de 1 490€",
    duration: "2–6 semaines",
    color: "#00C8E0",
    gradient: "from-[#00C8E0]/20 to-transparent",
  },
  {
    id: "print",
    Icon: Printer,
    title: "Design Print",
    subtitle: "Supports impactants",
    description: "Du flyer A5 à l'affiche grand format, nos créations print captivent l'attention et transmettent votre message avec force et élégance.",
    features: ["Flyers & dépliants", "Affiches & kakémonos", "Brochures & catalogues", "Packaging & étiquettes", "Papeterie d'entreprise", "Fichiers print-ready"],
    price: "À partir de 250€",
    duration: "3–7 jours",
    color: "#1565C0",
    gradient: "from-[#1565C0]/20 to-transparent",
  },
  {
    id: "evenementiel",
    Icon: CalendarDays,
    title: "Événementiel",
    subtitle: "Une présence mémorable",
    description: "Salons, conférences, lancements de produits — nous concevons l'ensemble de votre communication événementielle pour une expérience cohérente et impactante.",
    features: ["Stands & vitrines", "Signalétique directionnelle", "Roll-ups & oriflammes", "Goodies & cadeaux d'affaires", "Billetterie & programmes", "Habillage de scène"],
    price: "Sur devis",
    duration: "1–3 semaines",
    color: "#7C3AED",
    gradient: "from-[#7C3AED]/20 to-transparent",
  },
  {
    id: "mobile",
    Icon: Smartphone,
    title: "Applications Mobile",
    subtitle: "L'excellence mobile",
    description: "Interfaces iOS et Android pensées pour l'utilisateur. Nous concevons des expériences mobiles intuitives, performantes et visuellement irréprochables.",
    features: ["Audit UX existant", "Wireframes & prototypes", "Design UI haute fidélité", "Design System complet", "Handoff développeurs", "Tests utilisateurs"],
    price: "À partir de 2 490€",
    duration: "3–8 semaines",
    color: "#059669",
    gradient: "from-[#059669]/20 to-transparent",
  },
  {
    id: "digital",
    Icon: TrendingUp,
    title: "Stratégie Digitale",
    subtitle: "Boostez votre visibilité",
    description: "Contenus visuels, templates réseaux sociaux, campagnes display — une stratégie créative complète pour amplifier votre présence en ligne.",
    features: ["Audit de présence digitale", "Templates réseaux sociaux", "Contenu visuel mensuel", "Campagnes display", "Motion design", "Reporting mensuel"],
    price: "À partir de 490€/mois",
    duration: "Abonnement mensuel",
    color: "#DC2626",
    gradient: "from-[#DC2626]/20 to-transparent",
  },
];

const process = [
  { step: "01", title: "Brief & Découverte", desc: "Échanges approfondis pour comprendre vos objectifs, votre cible et votre univers de marque." },
  { step: "02", title: "Stratégie & Concept", desc: "Définition de l'orientation créative et présentation de 2–3 concepts distincts." },
  { step: "03", title: "Conception", desc: "Développement du concept retenu avec soin des détails et révisions collaboratives." },
  { step: "04", title: "Validation", desc: "Revue finale avec vous pour approbation et ajustements si nécessaires." },
  { step: "05", title: "Livraison", desc: "Livraison de tous les fichiers dans les formats requis avec documentation d'usage." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0E1A]">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-[#1A6FD4] rounded-full opacity-10 blur-[120px]" />
          <div className="absolute bottom-1/3 right-1/4 w-60 h-60 bg-[#00C8E0] rounded-full opacity-8 blur-[100px]" />
        </div>
        <div className="container-custom relative text-center">
          <span className="badge mb-6 inline-flex">Nos Expertises</span>
          <h1 className="font-black mb-6">
            Services <span className="gradient-text">Créatifs</span> Complets
          </h1>
          <p className="text-[#A8B8D8] text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Du logo à l&apos;application mobile, en passant par votre site web et vos supports print — 
            nous sommes votre partenaire créatif sur tous les fronts.
          </p>
          <Link href="/contact" className="btn-primary !inline-flex">
            Demander un devis gratuit <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-[#060910]">
        <div className="container-custom space-y-8">
          {services.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 50}>
              <div id={service.id} className="card overflow-hidden">
                <div className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${service.gradient.replace('/20', '')}`} />
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Left info */}
                  <div>
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${service.color}20`, color: service.color }}
                    >
                      <service.Icon size={28} />
                    </div>
                    <span className="text-xs font-medium uppercase tracking-widest" style={{ color: service.color }}>
                      {service.subtitle}
                    </span>
                    <h2 className="text-2xl font-bold mt-1 mb-3 text-white">{service.title}</h2>
                    <p className="text-[#555F7A] text-sm leading-relaxed">{service.description}</p>
                    <div className="flex gap-4 mt-5">
                      <div className="flex items-center gap-2 text-sm text-[#A8B8D8]">
                        <DollarSign size={14} style={{ color: service.color }} />
                        {service.price}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#A8B8D8]">
                        <Clock size={14} style={{ color: service.color }} />
                        {service.duration}
                      </div>
                    </div>
                    <Link href="/contact" className="btn-primary !mt-5 !py-2.5 !px-5 !text-sm !inline-flex" style={{background: `linear-gradient(135deg, ${service.color} 0%, #00C8E0 100%)`}}>
                      Demander un devis
                    </Link>
                  </div>

                  {/* Features */}
                  <div className="md:col-span-2">
                    <div className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Inclus dans cette prestation</div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((f) => (
                        <div key={f} className="flex items-start gap-3 text-sm text-[#A8B8D8]">
                          <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: service.color }} />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">Notre Méthode</span>
            <h2 className="text-3xl font-bold mb-4">
              Un processus <span className="gradient-text">structuré</span> et transparent
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 100}>
                <div className="card text-center relative">
                  {i < process.length - 1 && (
                    <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-6 h-px bg-gradient-to-r from-[#1A6FD4] to-transparent z-10" />
                  )}
                  <div className="text-3xl font-black gradient-text mb-3">{step.step}</div>
                  <div className="font-semibold text-white mb-2 text-sm">{step.title}</div>
                  <div className="text-xs text-[#555F7A] leading-relaxed">{step.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#060910]">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">
            Discutons de <span className="gradient-text">votre projet</span>
          </h2>
          <p className="text-[#A8B8D8] mb-8 max-w-xl mx-auto">
            Chaque projet est unique. Contactez-nous pour un échange sans engagement et recevez un devis personnalisé sous 24h.
          </p>
          <Link href="/contact" className="btn-primary !inline-flex !py-4 !px-10">
            Demander un devis gratuit <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
