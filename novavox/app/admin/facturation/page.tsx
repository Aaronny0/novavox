import type { Metadata } from "next";
import { CreditCard, Download, CheckCircle, Clock, AlertCircle, DollarSign, TrendingUp } from "lucide-react";

export const metadata: Metadata = { title: "Facturation — Admin NOVAVOX" };

const invoices = [
  { id: "FAC-2026-012", client: "Acme Business", project: "Site Vitrine ACME", amount: 1490, status: "PENDING", date: "5 Jan 2026", dueDate: "20 Jan 2026" },
  { id: "FAC-2026-011", client: "LuxeMode", project: "Identité LuxeMode 2026", amount: 2800, status: "PAID", date: "2 Jan 2026", dueDate: "17 Jan 2026" },
  { id: "FAC-2025-045", client: "SalonExpo", project: "Kit événementiel", amount: 1650, status: "PAID", date: "20 Déc 2025", dueDate: "4 Jan 2026" },
  { id: "FAC-2025-044", client: "BioNature", project: "Roll-up Salon", amount: 380, status: "OVERDUE", date: "15 Sep 2025", dueDate: "30 Sep 2025" },
  { id: "FAC-2025-043", client: "TechCo SAS", project: "Refonte identité", amount: 1200, status: "PAID", date: "1 Déc 2025", dueDate: "16 Déc 2025" },
  { id: "FAC-2025-042", client: "GreenEarth", project: "Brochure corporate", amount: 890, status: "PAID", date: "10 Nov 2025", dueDate: "25 Nov 2025" },
];

const statusConfig: Record<string, { label: string; class: string; icon: React.ElementType }> = {
  PAID:    { label: "Payée", class: "status-done", icon: CheckCircle },
  PENDING: { label: "En attente", class: "status-pending", icon: Clock },
  OVERDUE: { label: "En retard", class: "status-cancelled", icon: AlertCircle },
};

export default function AdminFacturationPage() {
  const totalPaid = invoices.filter(i => i.status === "PAID").reduce((s, i) => s + i.amount, 0);
  const totalPending = invoices.filter(i => i.status === "PENDING").reduce((s, i) => s + i.amount, 0);
  const totalOverdue = invoices.filter(i => i.status === "OVERDUE").reduce((s, i) => s + i.amount, 0);
  const totalMonth = totalPaid + totalPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Facturation</h1>
          <p className="text-[#555F7A] text-sm">Suivi des paiements clients</p>
        </div>
        <button className="btn-primary !py-2.5 !px-5 !text-sm">
          <CreditCard size={14} /> Nouvelle facture
        </button>
      </div>

      {/* KPIs */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "CA Total", value: `${totalMonth.toLocaleString("fr-FR")}€`, icon: DollarSign, color: "#1A6FD4" },
          { label: "Payé", value: `${totalPaid.toLocaleString("fr-FR")}€`, icon: CheckCircle, color: "#22C55E" },
          { label: "En attente", value: `${totalPending.toLocaleString("fr-FR")}€`, icon: Clock, color: "#FFA500" },
          { label: "En retard", value: `${totalOverdue.toLocaleString("fr-FR")}€`, icon: AlertCircle, color: "#EF4444" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20`, color }}>
                <Icon size={20} />
              </div>
              <TrendingUp size={14} style={{ color }} />
            </div>
            <span className="text-2xl font-black text-white">{value}</span>
            <div className="text-sm text-[#555F7A] mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card !p-0 overflow-hidden">
        <div className="p-5 border-b border-[rgba(26,111,212,0.15)] flex items-center justify-between">
          <h2 className="font-semibold text-white">{invoices.length} factures</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Factures clients">
            <thead>
              <tr className="border-b border-[rgba(26,111,212,0.15)]">
                {["N° Facture", "Client", "Projet", "Montant", "Date", "Échéance", "Statut", ""].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-[#555F7A] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => {
                const { label, class: cls, icon: StatusIcon } = statusConfig[inv.status];
                return (
                  <tr key={inv.id} className="border-b border-[rgba(26,111,212,0.08)] hover:bg-[rgba(26,111,212,0.04)] transition-colors">
                    <td className="px-5 py-4 text-sm font-medium text-white">{inv.id}</td>
                    <td className="px-5 py-4 text-sm text-[#A8B8D8]">{inv.client}</td>
                    <td className="px-5 py-4 text-sm text-[#A8B8D8]">{inv.project}</td>
                    <td className="px-5 py-4 text-sm font-bold text-white">{inv.amount.toLocaleString("fr-FR")}€</td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{inv.date}</td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{inv.dueDate}</td>
                    <td className="px-5 py-4">
                      <span className={`status-badge ${cls}`}>
                        <StatusIcon size={10} />
                        {label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button className="flex items-center gap-1.5 text-xs text-[#1A6FD4] hover:text-[#00C8E0] transition-colors" aria-label={`Télécharger ${inv.id}`}>
                        <Download size={13} /> PDF
                      </button>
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
