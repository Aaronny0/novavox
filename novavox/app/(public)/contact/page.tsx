import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact — Demandez votre devis gratuit",
  description: "Contactez NOVAVOX pour discuter de votre projet. Devis gratuit sous 24h. Formulaire de contact, email, téléphone.",
  alternates: { canonical: "https://novavox.fr/contact" },
};

const info = [
  { Icon: Mail, label: "Email", value: "contact@novavox.fr", href: "mailto:contact@novavox.fr" },
  { Icon: Phone, label: "Téléphone", value: "+33 6 12 34 56 78", href: "tel:+33612345678" },
  { Icon: MapPin, label: "Adresse", value: "Paris, Île-de-France", href: null },
  { Icon: Clock, label: "Disponibilité", value: "Lun–Ven 9h–18h", href: null },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-40 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#1A6FD4] rounded-full opacity-10 blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-[#00C8E0] rounded-full opacity-8 blur-[100px]" />
        </div>
        <div className="container-custom relative text-center">
          <div className="inline-flex items-center gap-2 badge mb-6">
            <MessageSquare size={13} />
            Devis gratuit en 24h
          </div>
          <h1 className="font-black mb-6">
            Parlons de votre <span className="gradient-text">projet</span>
          </h1>
          <p className="text-[#A8B8D8] text-lg max-w-2xl mx-auto leading-relaxed">
            Remplissez le formulaire ci-dessous ou contactez-nous directement. 
            Notre équipe vous répondra dans les 24h ouvrées.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-[#060910]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Info Column */}
            <div>
              <ScrollReveal>
                <h2 className="text-xl font-bold text-white mb-6">Nous contacter</h2>
                <div className="space-y-4 mb-8">
                  {info.map(({ Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(26,111,212,0.1)] border border-[rgba(26,111,212,0.2)] flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className="text-[#00C8E0]" />
                      </div>
                      <div>
                        <div className="text-xs text-[#555F7A] mb-0.5">{label}</div>
                        {href ? (
                          <a href={href} className="text-sm font-medium text-white hover:text-[#00C8E0] transition-colors">
                            {value}
                          </a>
                        ) : (
                          <span className="text-sm font-medium text-white">{value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* FAQ Snippet */}
              <ScrollReveal delay={100}>
                <div className="card">
                  <h3 className="font-semibold text-white mb-4">Questions fréquentes</h3>
                  <div className="space-y-4">
                    {[
                      { q: "Quel est le délai moyen ?", a: "De 3 jours à 6 semaines selon la prestation." },
                      { q: "Y a-t-il des révisions incluses ?", a: "Oui, chaque devis inclut des révisions illimitées." },
                      { q: "Travaillez-vous à distance ?", a: "Oui, nous collaborons avec des clients dans toute la France." },
                    ].map(({ q, a }) => (
                      <div key={q}>
                        <div className="text-sm font-medium text-white mb-1">{q}</div>
                        <div className="text-xs text-[#555F7A] leading-relaxed">{a}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={100}>
                <h2 className="text-xl font-bold text-white mb-6">Décrivez votre projet</h2>
                <ContactForm />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
