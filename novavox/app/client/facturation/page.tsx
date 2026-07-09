import type { Metadata } from "next";
import { CreditCard, Download, CheckCircle, Clock, AlertCircle, Receipt, TrendingUp } from "lucide-react";

export const metadata: Metadata = { title: "Facturation — Espace Client NOVAVOX" };

const invoices = [
  { id: "FAC-2026-001", project: "Refonte Logo", amount: 890, status: "PAID", date: "15 Déc 2025", dueDate: "30 Déc 2025" },
  { id: "FAC-2026-002", project: "Site Vitrine ACME", amount: 1490, status: "PENDING", date: "5 Jan 2026", dueDate: "20 Jan 2026" },
  { id: "FAC-2025-018", project: "Flyers Campagne", amount: 450, status: "PAID", date: "10 Nov 2025", dueDate: "25 Nov 2025" },
  { id: "FAC-2025-015", project: "Cartes de visite", amount: 250, status: "PAID", date: "1 Oct 2025", dueDate: "16 Oct 2025" },
  { id: "FAC-2025-012", project: "Roll-up Salon", amount: 380, status: "OVERDUE", date: "15 Sep 2025", dueDate: "30 Sep 2025" },
];

const statusConfig: Record<string, { label: string; class: string; icon: React.ElementType }> = {
  PAID:    { label: "Payée", class: "status-done", icon: CheckCircle },
  PENDING: { label: "En attente", class: "status-pending", icon: Clock },
  OVERDUE: { label: "En retard", class: "status-cancelled", icon: AlertCircle },
};

export default function ClientFacturationPage() {
  const totalPaid = invoices.filter(i => i.status === "PAID").reduce((s, i) => s + i.amount, 0);
  const totalPending = invoices.filter(i => i.status === "PENDING").reduce((s, i) => s + i.amount, 0);
  const totalOverdue = invoices.filter(i => i.status === "OVERDUE").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Facturation</h1>
        <p className="text-[#555F7A] text-sm">Historique de vos factures et paiements</p>
      </div>

      {/* Summary */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Total payé", value: `${totalPaid.toLocaleString("fr-FR")}€`, icon: CheckCircle, color: "#22C55E" },
          { label: "En attente", value: `${totalPending.toLocaleString("fr-FR")}€`, icon: Clock, color: "#FFA500" },
          { label: "En retard", value: `${totalOverdue.toLocaleString("fr-FR")}€`, icon: AlertCircle, color: "#EF4444" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20`, color }}>
                <Icon size={20} />
              </div>
              <span className="text-2xl font-black" style={{ color }}>{value}</span>
            </div>
            <div className="text-sm text-[#555F7A]">{label}</div>
          </div>
        ))}
      </div>

      {/* Invoices Table */}
      <div className="card !p-0 overflow-hidden">
        <div className="p-5 border-b border-[rgba(26,111,212,0.15)] flex items-center justify-between">
          <h2 className="font-semibold text-white flex items-center gap-2">
            <Receipt size={18} className="text-[#1A6FD4]" />
            Mes factures
          </h2>
          <span className="text-xs text-[#555F7A]">{invoices.length} factures</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Liste des factures">
            <thead>
              <tr className="border-b border-[rgba(26,111,212,0.15)]">
                {["N° Facture", "Projet", "Montant", "Date", "Échéance", "Statut", ""].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-[#555F7A] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => {
                const { label, class: cls, icon: StatusIcon } = statusConfig[inv.status];
                return (
                  <tr key={inv.id} className="border-b border-[rgba(26,111,212,0.08)] hover:bg-[rgba(26,111,212,0.04)] transition-colors">
                    <td className="px-5 py-4">
                      <span className="text-sm font-medium text-white">{inv.id}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#A8B8D8]">{inv.project}</td>
                    <td className="px-5 py-4 text-sm font-semibold text-white">{inv.amount.toLocaleString("fr-FR")}€</td>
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
                        <Download size={13} />
                        PDF
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="card">
        <h2 className="font-semibold text-white flex items-center gap-2 mb-4">
          <CreditCard size={18} className="text-[#1A6FD4]" />
          Moyens de paiement
        </h2>
        <div className="flex items-center gap-4 p-4 rounded-xl bg-[rgba(26,111,212,0.06)] border border-[rgba(26,111,212,0.12)]">
          <div className="w-12 h-8 rounded bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center">
            <CreditCard size={16} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-white">Virement bancaire</div>
            <div className="text-xs text-[#555F7A]">IBAN envoyé avec chaque facture</div>
          </div>
          <TrendingUp size={16} className="text-[#22C55E]" />
        </div>
      </div>
    </div>
  );
}
