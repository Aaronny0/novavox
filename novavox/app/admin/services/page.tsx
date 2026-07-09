import type { Metadata } from "next";
import { Palette, Globe, Printer, CalendarDays, Smartphone, TrendingUp, Plus, Edit, Eye } from "lucide-react";

export const metadata: Metadata = { title: "Services — Admin NOVAVOX" };

const services = [
  { id: 1, name: "Identité Visuelle", icon: Palette, price: "À partir de 490€", duration: "5–10 jours", active: true, orders: 12, color: "#1A6FD4" },
  { id: 2, name: "Création Web", icon: Globe, price: "À partir de 890€", duration: "15–30 jours", active: true, orders: 8, color: "#00C8E0" },
  { id: 3, name: "Design Print", icon: Printer, price: "À partir de 190€", duration: "3–7 jours", active: true, orders: 18, color: "#7C3AED" },
  { id: 4, name: "Événementiel", icon: CalendarDays, price: "À partir de 350€", duration: "7–14 jours", active: true, orders: 6, color: "#059669" },
  { id: 5, name: "Application Mobile", icon: Smartphone, price: "À partir de 2 900€", duration: "45–90 jours", active: true, orders: 3, color: "#DC2626" },
  { id: 6, name: "Stratégie Digitale", icon: TrendingUp, price: "À partir de 690€", duration: "Sur devis", active: false, orders: 2, color: "#1565C0" },
];

export default function AdminServicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gestion des Services</h1>
          <p className="text-[#555F7A] text-sm">{services.length} services configurés</p>
        </div>
        <button className="btn-primary !py-2.5 !px-5 !text-sm">
          <Plus size={14} /> Nouveau service
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((svc) => {
          const Icon = svc.icon;
          return (
            <div key={svc.id} className="card group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${svc.color}20`, color: svc.color }}>
                  <Icon size={22} />
                </div>
                <span className={`status-badge ${svc.active ? "status-done" : "status-cancelled"}`}>
                  {svc.active ? "Actif" : "Inactif"}
                </span>
              </div>
              <h2 className="font-semibold text-white mb-1">{svc.name}</h2>
              <p className="text-sm text-[#00C8E0] font-medium mb-1">{svc.price}</p>
              <p className="text-xs text-[#555F7A] mb-3">Délai : {svc.duration}</p>
              <p className="text-xs text-[#555F7A] mb-4">{svc.orders} commandes ce mois</p>
              <div className="flex gap-2 pt-3 border-t border-[rgba(26,111,212,0.1)]">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors">
                  <Edit size={12} /> Modifier
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors">
                  <Eye size={12} /> Voir
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
