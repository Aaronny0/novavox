"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    company: "CEO, EcoTech Solutions",
    content: "NOVAVOX a transformé notre image de marque de façon spectaculaire. La nouvelle identité visuelle nous a permis d'attirer des investisseurs sérieux et de renforcer notre crédibilité sur le marché. Un travail exceptionnel, livré dans les délais.",
    rating: 5,
    initials: "SM",
    color: "#1A6FD4",
  },
  {
    id: 2,
    name: "Thomas Dubois",
    company: "Fondateur, Maison Léa",
    content: "Notre site e-commerce a augmenté notre chiffre d'affaires de 340% en 6 mois grâce au travail de NOVAVOX. L'équipe est réactive, créative et toujours à l'écoute. Je recommande sans hésitation.",
    rating: 5,
    initials: "TD",
    color: "#00C8E0",
  },
  {
    id: 3,
    name: "Marie Lecomte",
    company: "Directrice Marketing, Festival Lumières",
    content: "Pour notre festival, NOVAVOX a créé une identité visuelle cohérente et percutante sur tous les supports. La collaboration a été fluide et le résultat final a dépassé toutes nos attentes.",
    rating: 5,
    initials: "ML",
    color: "#7C3AED",
  },
  {
    id: 4,
    name: "Pierre Fontaine",
    company: "CTO, FinTrack Pro",
    content: "L'interface de notre application mobile a été entièrement repensée par NOVAVOX. Le taux de rétention a augmenté de 60% et nos utilisateurs adorent la nouvelle expérience. Professionnalisme au top.",
    rating: 5,
    initials: "PF",
    color: "#059669",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section className="section-padding" aria-label="Témoignages clients">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-14">
          <span className="badge mb-4 inline-flex">Témoignages</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ce que disent <span className="gradient-text">nos clients</span>
          </h2>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          <div className="card relative overflow-hidden" aria-live="polite" aria-atomic="true">
            {/* Quote icon */}
            <div className="absolute top-6 right-6 opacity-10">
              <Quote size={80} />
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-6" aria-label={`${t.rating} étoiles sur 5`}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>

            {/* Content */}
            <p className="text-[#A8B8D8] text-base md:text-lg leading-relaxed mb-8 relative z-10">
              &ldquo;{t.content}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ backgroundColor: t.color }}
                aria-hidden="true"
              >
                {t.initials}
              </div>
              <div>
                <div className="font-semibold text-white">{t.name}</div>
                <div className="text-sm text-[#555F7A]">{t.company}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-[rgba(26,111,212,0.3)] flex items-center justify-center text-[#A8B8D8] hover:text-white hover:border-[#1A6FD4] hover:bg-[rgba(26,111,212,0.1)] transition-all"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Sélection du témoignage">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Témoignage ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? "w-8 h-2 bg-[#00C8E0]"
                      : "w-2 h-2 bg-[rgba(26,111,212,0.3)] hover:bg-[rgba(26,111,212,0.6)]"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-[rgba(26,111,212,0.3)] flex items-center justify-center text-[#A8B8D8] hover:text-white hover:border-[#1A6FD4] hover:bg-[rgba(26,111,212,0.1)] transition-all"
              aria-label="Témoignage suivant"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
