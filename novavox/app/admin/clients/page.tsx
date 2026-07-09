import type { Metadata } from "next";
import { Users, Search, Eye, Mail, FolderOpen, Plus } from "lucide-react";

export const metadata: Metadata = { title: "Gestion Clients — Admin NOVAVOX" };

const clients = [
  { id: 1, name: "Acme Business", email: "contact@acme.fr", projects: 3, status: "active", since: "Mars 2024", spent: "4 830€" },
  { id: 2, name: "TechCo SAS", email: "hello@techco.fr", projects: 2, status: "active", since: "Juin 2024", spent: "3 200€" },
  { id: 3, name: "GreenEarth", email: "info@greenearth.org", projects: 1, status: "active", since: "Nov 2025", spent: "890€" },
  { id: 4, name: "SalonExpo", email: "expo@salonexpo.fr", projects: 2, status: "active", since: "Sep 2024", spent: "1 650€" },
  { id: 5, name: "FoodFast", email: "team@foodfast.io", projects: 1, status: "prospect", since: "Jan 2026", spent: "0€" },
  { id: 6, name: "NovaTech", email: "hello@novatech.fr", projects: 0, status: "prospect", since: "Jan 2026", spent: "0€" },
  { id: 7, name: "LuxeMode", email: "direction@luxemode.fr", projects: 4, status: "active", since: "Jan 2023", spent: "12 400€" },
  { id: 8, name: "BioNature", email: "contact@bionature.fr", projects: 2, status: "inactive", since: "Fév 2024", spent: "2 100€" },
];

const statusCfg: Record<string, { label: string; class: string }> = {
  active:   { label: "Actif", class: "status-done" },
  prospect: { label: "Prospect", class: "status-active" },
  inactive: { label: "Inactif", class: "status-pending" },
};

export default function AdminClientsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gestion Clients</h1>
          <p className="text-[#555F7A] text-sm">{clients.length} clients enregistrés</p>
        </div>
        <button className="btn-primary !py-2.5 !px-5 !text-sm">
          <Plus size={14} /> Ajouter un client
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555F7A]" />
        <input
          type="text"
          placeholder="Rechercher un client..."
          className="form-input !pl-11 !py-3"
          aria-label="Rechercher un client"
        />
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Clients actifs", value: clients.filter(c => c.status === "active").length, color: "#22C55E" },
          { label: "Prospects", value: clients.filter(c => c.status === "prospect").length, color: "#00C8E0" },
          { label: "Inactifs", value: clients.filter(c => c.status === "inactive").length, color: "#FFA500" },
        ].map(({ label, value, color }) => (
          <div key={label} className="card flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20`, color }}>
              <Users size={20} />
            </div>
            <div>
              <span className="text-xl font-black text-white">{value}</span>
              <div className="text-xs text-[#555F7A]">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Client Table */}
      <div className="card !p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Liste des clients">
            <thead>
              <tr className="border-b border-[rgba(26,111,212,0.15)]">
                {["Client", "Email", "Projets", "CA", "Depuis", "Statut", ""].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-[#555F7A] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => {
                const { label, class: cls } = statusCfg[client.status];
                return (
                  <tr key={client.id} className="border-b border-[rgba(26,111,212,0.08)] hover:bg-[rgba(26,111,212,0.04)] transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                          {client.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                        </div>
                        <span className="text-sm font-medium text-white">{client.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{client.email}</td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 text-sm text-[#A8B8D8]">
                        <FolderOpen size={12} /> {client.projects}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-white">{client.spent}</td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{client.since}</td>
                    <td className="px-5 py-4">
                      <span className={`status-badge ${cls}`}>{label}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label={`Voir ${client.name}`}>
                          <Eye size={14} />
                        </button>
                        <button className="p-1.5 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label={`Contacter ${client.name}`}>
                          <Mail size={14} />
                        </button>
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
