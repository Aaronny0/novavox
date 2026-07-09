import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Target, Zap, Users, Award, Globe } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata: Metadata = {
  title: "À Propos — L'équipe créative NOVAVOX",
  description: "Découvrez l'histoire de NOVAVOX, notre équipe créative, nos valeurs et notre vision de la communication visuelle.",
  alternates: { canonical: "https://novavox.fr/a-propos" },
};

const values = [
  { Icon: Heart, title: "Passion Créative", desc: "Chaque projet est une opportunité de créer quelque chose d'extraordinaire. Nous mettons tout notre cœur dans chaque création.", color: "#DC2626" },
  { Icon: Target, title: "Excellence", desc: "Nous visons la perfection dans les moindres détails, de la typographie aux espaces blancs.", color: "#1A6FD4" },
  { Icon: Zap, title: "Innovation", desc: "Nous restons à la pointe des tendances créatives pour offrir des solutions avant-gardistes.", color: "#00C8E0" },
  { Icon: Users, title: "Collaboration", desc: "Vos projets réussissent quand nous travaillons ensemble. Vous êtes acteur de chaque étape.", color: "#7C3AED" },
  { Icon: Award, title: "Qualité", desc: "Zéro compromis sur la qualité. Nos livrables respectent les standards les plus élevés.", color: "#059669" },
  { Icon: Globe, title: "Accessibilité", desc: "Des créations pensées pour être accessibles au plus grand nombre, sur tous les supports.", color: "#1565C0" },
];

const team = [
  { name: "Alexandre Martin", role: "Directeur Créatif & Fondateur", initials: "AM", color: "#1A6FD4", bio: "15 ans d'expérience en direction artistique. Ancien de Publicis et TBWA." },
  { name: "Camille Dupont", role: "Lead Designer UI/UX", initials: "CD", color: "#00C8E0", bio: "Spécialiste en expérience utilisateur avec un goût prononcé pour les interfaces épurées." },
  { name: "Lucas Bernard", role: "Développeur Front-end", initials: "LB", color: "#7C3AED", bio: "Expert React/Next.js passionné par la performance et l'accessibilité web." },
  { name: "Emma Leclerc", role: "Designer Graphique Senior", initials: "EL", color: "#059669", bio: "Maîtrise de l'Adobe Suite et spécialiste en identité visuelle et packaging." },
  { name: "Romain Petit", role: "Chef de Projet", initials: "RP", color: "#DC2626", bio: "Garant de la satisfaction client et du respect des délais sur chaque projet." },
  { name: "Inès Morel", role: "Stratège Digitale", initials: "IM", color: "#1565C0", bio: "Experte en social media et campagnes digitales avec un sens aigu de la data." },
];

const stats = [
  { value: 8, suffix: " ans", label: "D'existence" },
  { value: 350, suffix: "+", label: "Projets livrés" },
  { value: 12, suffix: "", label: "Collaborateurs" },
  { value: 98, suffix: "%", label: "Satisfaction" },
];

export default function AProposPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-40 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#1A6FD4] rounded-full opacity-10 blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-60 h-60 bg-[#00C8E0] rounded-full opacity-8 blur-[100px]" />
        </div>
        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge mb-6 inline-flex">Notre Histoire</span>
              <h1 className="font-black mb-6">
                L&apos;agence créative qui <span className="gradient-text">change la donne</span>
              </h1>
              <p className="text-[#A8B8D8] text-lg leading-relaxed mb-6">
                Fondée en 2016 au cœur de Paris, NOVAVOX est née d&apos;une conviction simple : 
                chaque entreprise mérite une identité visuelle qui lui ressemble et qui la distingue.
              </p>
              <p className="text-[#A8B8D8] leading-relaxed mb-8">
                En 8 ans, nous avons accompagné plus de 350 entreprises — de la start-up en 
                phase de lancement aux grands groupes en quête de renouveau. Notre approche ? 
                Une collaboration étroite, une créativité sans limites et une rigueur absolue 
                dans l&apos;exécution.
              </p>
              <Link href="/contact" className="btn-primary !inline-flex">
                Travailler avec nous <ArrowRight size={16} />
              </Link>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat) => (
                <div key={stat.label} className="card text-center">
                  <div className="text-4xl font-black gradient-text mb-2">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-[#555F7A]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[#060910]" id="valeurs">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">Ce qui nous guide</span>
            <h2 className="text-3xl font-bold mb-4">
              Nos <span className="gradient-text">valeurs fondamentales</span>
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 80}>
                <div className="card group">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${value.color}20`, color: value.color }}
                  >
                    <value.Icon size={24} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-[#555F7A] text-sm leading-relaxed">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" id="equipe">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">Notre Équipe</span>
            <h2 className="text-3xl font-bold mb-4">
              Les talents derrière <span className="gradient-text">chaque projet</span>
            </h2>
            <p className="text-[#A8B8D8] max-w-xl mx-auto text-base">
              Une équipe pluridisciplinaire unie par la même passion pour le design et la communication.
            </p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 80}>
                <div className="card group text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 transition-transform group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${member.color} 0%, #00C8E0 100%)` }}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <h3 className="font-semibold text-white mb-1">{member.name}</h3>
                  <p className="text-xs text-[#00C8E0] font-medium mb-3">{member.role}</p>
                  <p className="text-[#555F7A] text-sm leading-relaxed">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
