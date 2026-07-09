import type { Metadata } from "next";
import { FileText, Plus, Send, Download, Edit, Search } from "lucide-react";

export const metadata: Metadata = { title: "Gestion Devis — Admin NOVAVOX" };

const devis = [
  { id: "DEV-042", client: "NovaTech", subject: "Identité visuelle complète", amount: 3500, status: "SENT", date: "8 Jan 2026", validUntil: "8 Fév 2026" },
  { id: "DEV-041", client: "Acme Business", subject: "Site vitrine + Blog", amount: 1490, status: "ACCEPTED", date: "5 Jan 2026", validUntil: "5 Fév 2026" },
  { id: "DEV-040", client: "GreenEarth", subject: "Brochure corporate", amount: 890, status: "DRAFT", date: "3 Jan 2026", validUntil: "—" },
  { id: "DEV-039", client: "FoodFast", subject: "App mobile UI/UX", amount: 4200, status: "SENT", date: "28 Déc 2025", validUntil: "28 Jan 2026" },
  { id: "DEV-038", client: "SalonExpo", subject: "Kit événementiel", amount: 1650, status: "ACCEPTED", date: "20 Déc 2025", validUntil: "20 Jan 2026" },
  { id: "DEV-037", client: "LuxeMode", subject: "Refonte branding", amount: 5800, status: "EXPIRED", date: "1 Déc 2025", validUntil: "1 Jan 2026" },
  { id: "DEV-036", client: "BioNature", subject: "Flyers + affiches", amount: 650, status: "REJECTED", date: "15 Nov 2025", validUntil: "15 Déc 2025" },
];

const statusCfg: Record<string, { label: string; class: string }> = {
  DRAFT:    { label: "Brouillon", class: "status-pending" },
  SENT:     { label: "Envoyé", class: "status-active" },
  ACCEPTED: { label: "Accepté", class: "status-done" },
  EXPIRED:  { label: "Expiré", class: "status-cancelled" },
  REJECTED: { label: "Refusé", class: "status-cancelled" },
};

export default function AdminDevisPage() {
  const totalSent = devis.filter(d => d.status === "SENT").reduce((s, d) => s + d.amount, 0);
  const totalAccepted = devis.filter(d => d.status === "ACCEPTED").reduce((s, d) => s + d.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gestion des Devis</h1>
          <p className="text-[#555F7A] text-sm">{devis.length} devis</p>
        </div>
        <button className="btn-primary !py-2.5 !px-5 !text-sm">
          <Plus size={14} /> Nouveau devis
        </button>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        {[
          { label: "Brouillons", value: devis.filter(d => d.status === "DRAFT").length, color: "#FFA500" },
          { label: "En attente", value: devis.filter(d => d.status === "SENT").length, color: "#00C8E0", sub: `${totalSent.toLocaleString("fr-FR")}€` },
          { label: "Acceptés", value: devis.filter(d => d.status === "ACCEPTED").length, color: "#22C55E", sub: `${totalAccepted.toLocaleString("fr-FR")}€` },
          { label: "Refusés/Expirés", value: devis.filter(d => ["EXPIRED", "REJECTED"].includes(d.status)).length, color: "#EF4444" },
        ].map(({ label, value, color, sub }) => (
          <div key={label} className="card flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20`, color }}>
              <FileText size={20} />
            </div>
            <div>
              <span className="text-xl font-black text-white">{value}</span>
              <div className="text-xs text-[#555F7A]">{label}</div>
              {sub && <div className="text-xs mt-0.5" style={{ color }}>{sub}</div>}
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555F7A]" />
        <input type="text" placeholder="Rechercher un devis..." className="form-input !pl-11 !py-2.5 !text-sm" aria-label="Rechercher" />
      </div>

      {/* Table */}
      <div className="card !p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Liste des devis">
            <thead>
              <tr className="border-b border-[rgba(26,111,212,0.15)]">
                {["N°", "Client", "Objet", "Montant", "Date", "Validité", "Statut", ""].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-[#555F7A] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {devis.map((d) => {
                const { label, class: cls } = statusCfg[d.status];
                return (
                  <tr key={d.id} className="border-b border-[rgba(26,111,212,0.08)] hover:bg-[rgba(26,111,212,0.04)] transition-colors">
                    <td className="px-5 py-4 text-sm font-medium text-white">{d.id}</td>
                    <td className="px-5 py-4 text-sm text-[#A8B8D8]">{d.client}</td>
                    <td className="px-5 py-4 text-sm text-[#A8B8D8]">{d.subject}</td>
                    <td className="px-5 py-4 text-sm font-bold text-white">{d.amount.toLocaleString("fr-FR")}€</td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{d.date}</td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{d.validUntil}</td>
                    <td className="px-5 py-4"><span className={`status-badge ${cls}`}>{label}</span></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        {d.status === "DRAFT" && (
                          <>
                            <button className="p-1.5 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Modifier"><Edit size={13} /></button>
                            <button className="p-1.5 rounded-lg text-[#555F7A] hover:text-[#00C8E0] hover:bg-white/5 transition-colors" aria-label="Envoyer"><Send size={13} /></button>
                          </>
                        )}
                        <button className="p-1.5 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Télécharger"><Download size={13} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
