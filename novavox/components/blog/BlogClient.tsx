"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Calendar, Tag, ArrowRight, Clock } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categories = ["Tous", "Design", "Web", "Branding", "Conseils", "Tendances"];

const posts = [
  { id: 1, title: "5 tendances design à adopter en 2026", category: "Tendances", date: "3 Jan 2026", readTime: "5 min", excerpt: "Découvrez les tendances qui vont dominer le monde du design graphique cette année.", tags: ["Design", "2026", "Tendances"], gradient: "from-[#1A6FD4] to-[#00C8E0]" },
  { id: 2, title: "Comment créer une identité de marque cohérente", category: "Branding", date: "28 Déc 2025", readTime: "8 min", excerpt: "Guide complet pour construire une identité visuelle forte et mémorable pour votre entreprise.", tags: ["Branding", "Logo", "Charte"], gradient: "from-[#7C3AED] to-[#1A6FD4]" },
  { id: 3, title: "Les secrets d'un site web qui convertit", category: "Web", date: "15 Déc 2025", readTime: "6 min", excerpt: "UX, performance, SEO — les éléments clés pour transformer vos visiteurs en clients.", tags: ["Web", "UX", "Conversion"], gradient: "from-[#059669] to-[#00C8E0]" },
  { id: 4, title: "Typographie : choisir la bonne police pour votre marque", category: "Design", date: "5 Déc 2025", readTime: "4 min", excerpt: "La typographie est l'âme de votre identité visuelle. Découvrez comment bien la choisir.", tags: ["Typographie", "Design", "Branding"], gradient: "from-[#DC2626] to-[#7C3AED]" },
  { id: 5, title: "Print vs Digital : quelle stratégie pour votre communication", category: "Conseils", date: "20 Nov 2025", readTime: "7 min", excerpt: "Faut-il choisir entre print et digital ? La réponse vous surprendra.", tags: ["Print", "Digital", "Stratégie"], gradient: "from-[#1565C0] to-[#00C8E0]" },
  { id: 6, title: "Mobile-first : concevoir pour les petits écrans d'abord", category: "Web", date: "10 Nov 2025", readTime: "6 min", excerpt: "Plus de 60% du trafic vient du mobile. Voici comment adapter votre design.", tags: ["Mobile", "UX", "Responsive"], gradient: "from-[#00C8E0] to-[#1565C0]" },
];

export default function BlogClient() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [search, setSearch] = useState("");

  const filtered = posts.filter((post) => {
    const matchCat = activeCategory === "Tous" || post.category === activeCategory;
    const matchSearch =
      search === "" ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555F7A]" />
          <input
            type="search"
            placeholder="Rechercher un article..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input !pl-10"
            aria-label="Rechercher des articles"
          />
        </div>
        <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Filtrer par catégorie">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-[#1A6FD4] to-[#00C8E0] text-white"
                  : "bg-[rgba(26,111,212,0.1)] text-[#A8B8D8] border border-[rgba(26,111,212,0.2)] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-[#555F7A]">
          <Search size={48} className="mx-auto mb-4 opacity-30" />
          <p>Aucun article trouvé pour votre recherche.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 60}>
              <Link href={`/blog/${post.id}`} className="card group flex flex-col h-full no-underline">
                {/* Cover */}
                <div className={`w-full h-44 rounded-xl bg-gradient-to-br ${post.gradient} mb-5 relative flex items-center justify-center overflow-hidden`}>
                  <span className="text-6xl font-black text-white/20">{post.category.charAt(0)}</span>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/20 backdrop-blur-sm text-white">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-[#555F7A] mb-3">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={11} /> {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} /> {post.readTime} de lecture
                  </span>
                </div>

                <h2 className="text-base font-semibold text-white mb-2 group-hover:text-[#00C8E0] transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-[#555F7A] text-sm leading-relaxed flex-1">{post.excerpt}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-[rgba(26,111,212,0.1)] text-[#A8B8D8]">
                      <Tag size={9} /> {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1 mt-4 text-sm font-medium text-[#1A6FD4] group-hover:text-[#00C8E0] transition-colors">
                  Lire l&apos;article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      )}
    </>
  );
}
