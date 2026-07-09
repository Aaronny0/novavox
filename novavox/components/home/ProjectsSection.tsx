import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const projects = [
  {
    id: 1,
    title: "Refonte Identité — EcoTech Solutions",
    category: "Identité Visuelle",
    description: "Création d'une identité visuelle complète pour une startup tech éco-responsable : logo, charte, déclinaisons.",
    gradient: "from-[#1A6FD4] to-[#00C8E0]",
    tags: ["Logo", "Branding", "Charte Graphique"],
  },
  {
    id: 2,
    title: "Site E-commerce — Maison Léa",
    category: "Création Web",
    description: "Boutique en ligne pour une marque de cosmétiques naturels avec tunnel d'achat optimisé et UX soignée.",
    gradient: "from-[#7C3AED] to-[#1A6FD4]",
    tags: ["E-commerce", "UX/UI", "Next.js"],
  },
  {
    id: 3,
    title: "Campagne Print — Festival Lumières",
    category: "Design Print",
    description: "Conception de tous les supports de communication pour un festival culturel : affiches, programmes, signalétique.",
    gradient: "from-[#059669] to-[#00C8E0]",
    tags: ["Affiche", "Programme", "Événementiel"],
  },
  {
    id: 4,
    title: "App Mobile — FinTrack Pro",
    category: "Application Mobile",
    description: "Interface utilisateur d'une application de gestion financière avec dashboard intuitif et visualisations data.",
    gradient: "from-[#DC2626] to-[#7C3AED]",
    tags: ["iOS", "Android", "UI Design"],
  },
];

export default function ProjectsSection() {
  return (
    <section className="section-padding bg-[#060910]" id="portfolio" aria-label="Nos projets récents">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-14">
          <span className="badge mb-4 inline-flex">Nos Réalisations</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Projets qui nous <span className="gradient-text">rendent fiers</span>
          </h2>
          <p className="text-[#A8B8D8] max-w-2xl mx-auto text-base leading-relaxed">
            Chaque projet est une aventure unique. Voici quelques-unes de nos créations récentes 
            qui illustrent notre savoir-faire.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 100}>
              <div className="card group cursor-pointer overflow-hidden">
                {/* Visual placeholder with gradient */}
                <div className={`w-full h-48 rounded-xl bg-gradient-to-br ${project.gradient} mb-5 relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="text-8xl font-black text-white">{project.category.charAt(0)}</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ExternalLink size={16} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/20 backdrop-blur-sm text-white">
                      {project.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00C8E0] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#555F7A] text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-full bg-[rgba(26,111,212,0.1)] text-[#A8B8D8] border border-[rgba(26,111,212,0.15)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center">
          <Link href="/portfolio" className="btn-primary !inline-flex">
            Voir tout le portfolio <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
