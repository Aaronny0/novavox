import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CtaSection() {
  return (
    <section className="section-padding relative overflow-hidden" aria-label="Appel à l'action">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1428] via-[#0A0E1A] to-[#0D1428]" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#1A6FD4] rounded-full opacity-10 blur-[150px]" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-[#00C8E0] rounded-full opacity-8 blur-[120px]" />
      </div>

      <div className="container-custom relative">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,200,224,0.1)] border border-[rgba(0,200,224,0.2)] text-[#00C8E0] text-sm font-medium mb-8">
              <MessageSquare size={14} />
              Devis gratuit en 24h
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              Prêt à donner vie à{" "}
              <span className="gradient-text">votre projet ?</span>
            </h2>

            <p className="text-[#A8B8D8] text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Parlez-nous de votre vision. En 24 heures, vous recevez un devis 
              personnalisé et un premier échange avec notre équipe créative.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary !py-4 !px-10 !text-base group">
                <span>Démarrer un projet</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/services" className="btn-outline !py-4 !px-10 !text-base">
                Voir nos services
              </Link>
            </div>

            <p className="text-[#555F7A] text-sm mt-8">
              Aucun engagement — Devis 100% gratuit et sans obligation
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
