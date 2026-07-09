"use client";

import Link from "next/link";
import { Zap, Mail, Phone, MapPin, Share2, MessageCircle, Globe, Send, Rss } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Identité Visuelle", href: "/services#identite" },
    { label: "Création Web", href: "/services#web" },
    { label: "Design Print", href: "/services#print" },
    { label: "Événementiel", href: "/services#evenementiel" },
    { label: "Applications Mobile", href: "/services#mobile" },
    { label: "Stratégie Digitale", href: "/services#digital" },
  ],
  company: [
    { label: "À Propos", href: "/a-propos" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Carrières", href: "/a-propos#equipe" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Mentions Légales", href: "/mentions-legales" },
    { label: "Confidentialité", href: "/confidentialite" },
    { label: "CGV", href: "/mentions-legales#cgv" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#060910] border-t border-[rgba(26,111,212,0.15)]" role="contentinfo">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5" aria-label="NOVAVOX - Accueil">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center">
                <Zap size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold">
                NOVA<span className="gradient-text">VOX</span>
              </span>
            </Link>
            <p className="text-[#555F7A] text-sm leading-relaxed mb-6">
              Agence créative spécialisée en design graphique, développement web et communication digitale. 
              Nous donnons vie à votre identité de marque.
            </p>
            <div className="space-y-3 text-sm text-[#555F7A]">
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-[#00C8E0] flex-shrink-0" />
                <a href="mailto:contact@novavox.fr" className="hover:text-white transition-colors">
                  contact@novavox.fr
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-[#00C8E0] flex-shrink-0" />
                <a href="tel:+33612345678" className="hover:text-white transition-colors">
                  +33 6 12 34 56 78
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-[#00C8E0] flex-shrink-0 mt-0.5" />
                <span>Paris, France</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#555F7A] hover:text-[#00C8E0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Entreprise</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#555F7A] hover:text-[#00C8E0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Newsletter</h3>
            <p className="text-sm text-[#555F7A] mb-4">
              Recevez nos conseils en design et communication.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()} aria-label="Inscription newsletter">
              <input
                type="email"
                placeholder="votre@email.fr"
                className="form-input !py-3 !text-sm"
                aria-label="Adresse email pour la newsletter"
              />
              <button type="submit" className="btn-primary !py-3 !text-sm !justify-center">
                S&apos;abonner
              </button>
            </form>
            
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: Share2, href: "#", label: "Facebook" },
                { Icon: MessageCircle, href: "#", label: "Twitter/X" },
                { Icon: Globe, href: "#", label: "Instagram" },
                { Icon: Send, href: "#", label: "LinkedIn" },
                { Icon: Rss, href: "#", label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-[rgba(26,111,212,0.1)] border border-[rgba(26,111,212,0.2)] flex items-center justify-center text-[#555F7A] hover:text-[#00C8E0] hover:border-[#00C8E0] hover:bg-[rgba(0,200,224,0.1)] transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[rgba(26,111,212,0.15)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#555F7A]">
            © {currentYear} NOVAVOX. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-[#555F7A] hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
