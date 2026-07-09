import type { Metadata } from "next";
import PortfolioClient from "@/components/portfolio/PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio — Logos, Web, Print, Événementiel, Mobile",
  description: "Découvrez les réalisations de NOVAVOX : logos, sites web, designs print, habillages événementiels et applications mobiles.",
  alternates: { canonical: "https://novavox.fr/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0E1A]">
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-[#1A6FD4] rounded-full opacity-10 blur-[120px]" />
        </div>
        <div className="container-custom relative text-center">
          <span className="badge mb-6 inline-flex">Nos Réalisations</span>
          <h1 className="font-black mb-6">
            Notre <span className="gradient-text">Portfolio</span> Créatif
          </h1>
          <p className="text-[#A8B8D8] text-lg max-w-2xl mx-auto leading-relaxed">
            Chaque projet raconte une histoire. Parcourez nos créations par catégorie 
            et découvrez l&apos;étendue de notre savoir-faire.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-[#060910]">
        <div className="container-custom">
          <PortfolioClient />
        </div>
      </section>
    </>
  );
}
