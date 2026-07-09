"use client";

import { useState, useCallback } from "react";
import { X, ZoomIn, Filter } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categories = ["Tous", "Logos", "Web", "Print", "Événementiel", "Mobile"];

const items = [
  { id: 1, title: "Logo EcoTech", category: "Logos", color: "from-[#1A6FD4] to-[#00C8E0]", tags: ["Logo", "Branding"] },
  { id: 2, title: "Site Maison Léa", category: "Web", color: "from-[#7C3AED] to-[#1A6FD4]", tags: ["E-commerce", "Next.js"] },
  { id: 3, title: "Affiche Festival", category: "Print", color: "from-[#059669] to-[#00C8E0]", tags: ["Affiche", "Événementiel"] },
  { id: 4, title: "App FinTrack", category: "Mobile", color: "from-[#DC2626] to-[#7C3AED]", tags: ["iOS", "UI Design"] },
  { id: 5, title: "Stand Salon Tech", category: "Événementiel", color: "from-[#1565C0] to-[#00C8E0]", tags: ["Stand", "Signalétique"] },
  { id: 6, title: "Logo NaturaPure", category: "Logos", color: "from-[#059669] to-[#1A6FD4]", tags: ["Logo", "Cosmétiques"] },
  { id: 7, title: "Site BioShop", category: "Web", color: "from-[#00C8E0] to-[#1565C0]", tags: ["Vitrine", "UX/UI"] },
  { id: 8, title: "Brochure CorpTech", category: "Print", color: "from-[#7C3AED] to-[#DC2626]", tags: ["Brochure", "B2B"] },
  { id: 9, title: "App FitCoach", category: "Mobile", color: "from-[#059669] to-[#7C3AED]", tags: ["Android", "Santé"] },
  { id: 10, title: "Roll-up FinancePro", category: "Événementiel", color: "from-[#DC2626] to-[#1A6FD4]", tags: ["Roll-up", "Finance"] },
  { id: 11, title: "Logo CryptoWave", category: "Logos", color: "from-[#00C8E0] to-[#7C3AED]", tags: ["Logo", "Crypto"] },
  { id: 12, title: "Portail RH SaaS", category: "Web", color: "from-[#1A6FD4] to-[#059669]", tags: ["SaaS", "Dashboard"] },
];

export default function PortfolioClient() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [lightboxItem, setLightboxItem] = useState<typeof items[0] | null>(null);

  const filtered = activeCategory === "Tous" 
    ? items 
    : items.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  return (
    <>
      {/* Filter Tabs */}
      <div className="flex items-center gap-2 flex-wrap justify-center mb-10" role="tablist" aria-label="Filtrer par catégorie">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? "bg-gradient-to-r from-[#1A6FD4] to-[#00C8E0] text-white shadow-[0_0_20px_rgba(0,200,224,0.3)]"
                : "bg-[rgba(26,111,212,0.1)] text-[#A8B8D8] border border-[rgba(26,111,212,0.2)] hover:border-[#1A6FD4] hover:text-white"
            }`}
          >
            {cat === "Tous" && <Filter size={13} />}
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((item, i) => (
          <ScrollReveal key={item.id} delay={i * 60}>
            <button
              className="group w-full text-left cursor-pointer"
              onClick={() => setLightboxItem(item)}
              aria-label={`Voir le projet: ${item.title}`}
            >
              <div className="card !p-0 overflow-hidden">
                {/* Image placeholder */}
                <div className={`w-full aspect-[4/3] bg-gradient-to-br ${item.color} relative`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <span className="text-7xl font-black text-white">
                      {item.title.charAt(0)}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ZoomIn size={22} className="text-white" />
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-black/40 backdrop-blur-sm text-white">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white text-sm mb-2 group-hover:text-[#00C8E0] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded-full bg-[rgba(26,111,212,0.1)] text-[#A8B8D8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          </ScrollReveal>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Détails du projet: ${lightboxItem.title}`}
        >
          <div
            className="relative max-w-2xl w-full mx-4 card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
              aria-label="Fermer la lightbox"
            >
              <X size={16} />
            </button>
            <div className={`w-full h-64 bg-gradient-to-br ${lightboxItem.color} flex items-center justify-center`}>
              <span className="text-9xl font-black text-white/30">{lightboxItem.title.charAt(0)}</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-medium text-[#00C8E0] uppercase tracking-wider">{lightboxItem.category}</span>
              <h3 className="text-xl font-bold text-white mt-1 mb-3">{lightboxItem.title}</h3>
              <div className="flex flex-wrap gap-2 mb-5">
                {lightboxItem.tags.map((tag) => (
                  <span key={tag} className="badge">{tag}</span>
                ))}
              </div>
              <p className="text-[#555F7A] text-sm leading-relaxed">
                Projet réalisé dans le cadre d&apos;une collaboration créative. Notre équipe a travaillé en étroite collaboration avec le client pour délivrer un résultat exceptionnel.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
