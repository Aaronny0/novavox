"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export default function HeroSection() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create floating particles
    const container = particlesRef.current;
    if (!container) return;

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement("div");
      particle.className = "absolute rounded-full opacity-20 pointer-events-none";
      const size = Math.random() * 4 + 2;
      particle.style.cssText = `
        width: ${size}px; height: ${size}px;
        background: ${Math.random() > 0.5 ? "#1A6FD4" : "#00C8E0"};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
        animation-delay: ${Math.random() * 3}s;
      `;
      container.appendChild(particle);
    }

    return () => {
      while (container.firstChild) container.removeChild(container.firstChild);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Section hero - NOVAVOX"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0E1A]">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1A6FD4] rounded-full opacity-10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00C8E0] rounded-full opacity-8 blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1565C0] rounded-full opacity-5 blur-[150px]" />
        
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(26,111,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(26,111,212,1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        
        {/* Particles */}
        <div ref={particlesRef} className="absolute inset-0" aria-hidden="true" />
      </div>

      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-8 animate-fade-in-up">
            <span className="badge">
              <Sparkles size={12} />
              Agence Créative Parisienne
            </span>
          </div>

          {/* H1 */}
          <h1
            className="text-[clamp(40px,6vw,72px)] font-black leading-[1.05] mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.1s", animationFillMode: "both" }}
          >
            Votre{" "}
            <span className="gradient-text">Identité de Marque</span>
            <br />
            Réinventée par le Design
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-[#A8B8D8] max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.2s", animationFillMode: "both" }}
          >
            De la conception à la livraison, NOVAVOX transforme vos idées en 
            expériences visuelles mémorables. Logo, site web, print, mobile — nous créons 
            ce qui vous démarque.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up"
            style={{ animationDelay: "0.3s", animationFillMode: "both" }}
          >
            <Link href="/contact" className="btn-primary !py-4 !px-8 !text-base group">
              <span>Démarrer votre projet</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/portfolio" className="btn-outline !py-4 !px-8 !text-base group">
              <Play size={16} className="text-[#00C8E0]" />
              <span>Voir nos réalisations</span>
            </Link>
          </div>

          {/* Trust badges */}
          <div
            className="flex flex-wrap items-center justify-center gap-8 text-sm text-[#555F7A] animate-fade-in-up"
            style={{ animationDelay: "0.4s", animationFillMode: "both" }}
          >
            {[
              "✓ Devis gratuit en 24h",
              "✓ Livraison dans les délais",
              "✓ Révisions illimitées",
              "✓ Support dédié",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Visual — 3D-like floating cards */}
        <div className="mt-20 relative max-w-5xl mx-auto h-64 hidden md:block" aria-hidden="true">
          {/* Floating card 1 */}
          <div
            className="absolute left-0 top-0 card !p-4 w-48 animate-float"
            style={{ animationDelay: "0s" }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center text-xs font-bold">L</div>
              <div>
                <div className="text-xs font-semibold">Logo Design</div>
                <div className="text-xs text-[#555F7A]">Identité Visuelle</div>
              </div>
            </div>
            <div className="h-1 rounded-full bg-[rgba(26,111,212,0.2)] overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#1A6FD4] to-[#00C8E0]" />
            </div>
            <div className="text-xs text-right mt-1 text-[#00C8E0]">80%</div>
          </div>

          {/* Floating card 2 */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-4 card !p-4 w-56 animate-float"
            style={{ animationDelay: "1s" }}
          >
            <div className="text-xs text-[#555F7A] mb-2">Projets livrés ce mois</div>
            <div className="text-3xl font-black gradient-text">+24</div>
            <div className="text-xs text-green-400 mt-1">↑ 18% vs mois précédent</div>
          </div>

          {/* Floating card 3 */}
          <div
            className="absolute right-0 top-0 card !p-4 w-48 animate-float"
            style={{ animationDelay: "2s" }}
          >
            <div className="text-xs text-[#555F7A] mb-3">Satisfaction client</div>
            <div className="flex items-end gap-1">
              {[4, 6, 5, 8, 7, 9, 8].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-[#1A6FD4] to-[#00C8E0]"
                  style={{ height: `${h * 5}px` }}
                />
              ))}
            </div>
            <div className="text-xs font-bold text-[#00C8E0] mt-2">98.5%</div>
          </div>

          {/* Center glow line */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-[#1A6FD4] to-transparent opacity-30" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#555F7A] animate-bounce" aria-hidden="true">
        <span className="text-xs uppercase tracking-widest">Défiler</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#555F7A] to-transparent" />
      </div>
    </section>
  );
}
