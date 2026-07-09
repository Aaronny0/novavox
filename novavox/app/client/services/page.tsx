import type { Metadata } from "next";
import Link from "next/link";
import { Palette, Globe, Printer, CalendarDays, Smartphone, TrendingUp, ArrowRight, DollarSign, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Catalogue de Services — Espace Client NOVAVOX" };

const services = [
  { Icon: Palette, title: "Identité Visuelle", desc: "Logo, charte graphique, branding complet.", price: "Dès 890€", delay: "5–10 jours", color: "#1A6FD4" },
  { Icon: Globe, title: "Site Web", desc: "Site vitrine, e-commerce, application web.", price: "Dès 1 490€", delay: "2–6 semaines", color: "#00C8E0" },
  { Icon: Printer, title: "Design Print", desc: "Flyers, affiches, brochures, packaging.", price: "Dès 250€", delay: "3–7 jours", color: "#1565C0" },
  { Icon: CalendarDays, title: "Événementiel", desc: "Stands, signalétique, roll-ups.", price: "Sur devis", delay: "1–3 semaines", color: "#7C3AED" },
  { Icon: Smartphone, title: "Application Mobile", desc: "UI/UX iOS & Android.", price: "Dès 2 490€", delay: "3–8 semaines", color: "#059669" },
  { Icon: TrendingUp, title: "Stratégie Digitale", desc: "Réseaux sociaux, contenu, campagnes.", price: "Dès 490€/mois", delay: "Abonnement", color: "#DC2626" },
];

export default function ClientServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Catalogue de Services</h1>
        <p className="text-[#555F7A] text-sm">Sélectionnez une prestation pour soumettre une demande</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map(({ Icon, title, desc, price, delay, color }) => (
          <div key={title} className="card group flex flex-col">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
              style={{ backgroundColor: `${color}20`, color }}
            >
              <Icon size={24} />
            </div>
            <h2 className="font-semibold text-white mb-2">{title}</h2>
            <p className="text-sm text-[#555F7A] leading-relaxed flex-1">{desc}</p>
            <div className="flex items-center gap-4 mt-4 text-xs text-[#555F7A]">
              <span className="flex items-center gap-1"><DollarSign size={11} style={{ color }} />{price}</span>
              <span className="flex items-center gap-1"><Clock size={11} style={{ color }} />{delay}</span>
            </div>
            <Link
              href={`/client/services/demande?type=${encodeURIComponent(title)}`}
              className="btn-primary !mt-4 !py-2.5 !text-sm !justify-center"
              style={{ background: `linear-gradient(135deg, ${color} 0%, #00C8E0 100%)` }}
            >
              Soumettre une demande <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
