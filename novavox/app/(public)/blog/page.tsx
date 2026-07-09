import type { Metadata } from "next";
import BlogClient from "@/components/blog/BlogClient";

export const metadata: Metadata = {
  title: "Blog — Conseils Design, Web & Communication",
  description: "Articles, conseils et tendances en design graphique, création web, branding et stratégie de communication digitale par l'équipe NOVAVOX.",
  alternates: { canonical: "https://novavox.fr/blog" },
};

export default function BlogPage() {
  return (
    <>
      <section className="section-padding pt-40 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-[#1A6FD4] rounded-full opacity-10 blur-[120px]" />
        </div>
        <div className="container-custom relative text-center">
          <span className="badge mb-6 inline-flex">Blog & Ressources</span>
          <h1 className="font-black mb-6">
            Conseils & <span className="gradient-text">Inspirations Créatives</span>
          </h1>
          <p className="text-[#A8B8D8] text-lg max-w-2xl mx-auto leading-relaxed">
            Plongez dans l&apos;univers du design, du web et de la communication 
            à travers nos articles et guides pratiques.
          </p>
        </div>
      </section>
      <section className="section-padding bg-[#060910]">
        <div className="container-custom">
          <BlogClient />
        </div>
      </section>
    </>
  );
}
