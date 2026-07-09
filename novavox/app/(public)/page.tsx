import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import ServicesSection from "@/components/home/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "NOVAVOX — Agence de Communication & Design Créatif",
  description:
    "NOVAVOX, agence créative parisienne spécialisée en identité visuelle, création de sites web, design graphique et stratégie de communication digitale. Donnez vie à votre marque.",
  alternates: {
    canonical: "https://novavox.fr",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
