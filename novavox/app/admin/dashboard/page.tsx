import type { Metadata } from "next";
import Link from "next/link";
import {
  Users, FolderOpen, FileText, CreditCard, TrendingUp,
  DollarSign, Eye,
} from "lucide-react";

export const metadata: Metadata = { title: "Dashboard Admin — NOVAVOX" };

const recentProjects = [
  { id: 1, name: "Refonte Logo ACME", client: "Acme Business", status: "REVISION", progress: 60 },
  { id: 2, name: "Site Vitrine TechCo", client: "TechCo SAS", status: "CONCEPTION", progress: 25 },
  { id: 3, name: "Brochures SalonExpo", client: "SalonExpo", status: "DELIVERY", progress: 95 },
  { id: 4, name: "App Mobile FoodFast", client: "FoodFast", status: "BRIEF", progress: 10 },
];

const recentDevis = [
  { id: "DEV-042", client: "NovaTech", amount: 3500, status: "SENT", date: "8 Jan" },
  { id: "DEV-041", client: "Acme Business", amount: 1490, status: "ACCEPTED", date: "5 Jan" },
  { id: "DEV-040", client: "GreenEarth", amount: 890, status: "DRAFT", date: "3 Jan" },
];

const statusConfig: Record<string, { label: string; class: string }> = {
  BRIEF:      { label: "Brief", class: "status-pending" },
  CONCEPTION: { label: "Conception", class: "status-active" },
  REVISION:   { label: "Révisions", class: "status-active" },
  DELIVERY:   { label: "Livraison", class: "status-done" },
  DRAFT:      { label: "Brouillon", class: "status-pending" },
  SENT:       { label: "Envoyé", class: "status-active" },
  ACCEPTED:   { label: "Accepté", class: "status-done" },
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Dashboard Admin</h1>
          <p className="text-[#555F7A] text-sm">Vue d&apos;ensemble de l&apos;activité NOVAVOX</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/devis" className="btn-outline !py-2.5 !px-5 !text-sm">
            <FileText size={14} /> Nouveau devis
          </Link>
          <Link href="/admin/projets" className="btn-primary !py-2.5 !px-5 !text-sm">
            <FolderOpen size={14} /> Nouveau projet
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Projets actifs", value: "14", icon: FolderOpen, color: "#1A6FD4", change: "+3 ce mois" },
          { label: "Clients", value: "42", icon: Users, color: "#00C8E0", change: "+5 ce mois" },
          { label: "Devis en attente", value: "6", icon: FileText, color: "#FFA500", change: "12 450€ total" },
          { label: "CA Mensuel", value: "18,5k€", icon: DollarSign, color: "#22C55E", change: "+12% vs. M-1" },
        ].map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} className="card">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20`, color }}>
                <Icon size={20} />
              </div>
              <TrendingUp size={14} style={{ color }} />
            </div>
            <span className="text-2xl font-black text-white">{value}</span>
            <div className="text-sm text-[#555F7A] mt-1">{label}</div>
            <div className="text-xs mt-1" style={{ color }}>{change}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <FolderOpen size={18} className="text-[#1A6FD4]" />
              Projets récents
            </h2>
            <Link href="/admin/projets" className="text-xs text-[#00C8E0] hover:underline">Voir tous →</Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map((p) => {
              const { label, class: cls } = statusConfig[p.status];
              return (
                <div key={p.id} className="card flex items-center gap-4 !p-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-medium text-white truncate">{p.name}</span>
                      <span className={`status-badge !text-[10px] !py-0.5 !px-2 ${cls}`}>{label}</span>
                    </div>
                    <span className="text-xs text-[#555F7A]">{p.client}</span>
                  </div>
                  <div className="w-24 flex-shrink-0">
                    <div className="flex justify-between text-xs text-[#555F7A] mb-1">
                      <span>{p.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                  <Link href={`/admin/projets/${p.id}`} className="p-2 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Voir le projet">
                    <Eye size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Devis */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <FileText size={18} className="text-[#1A6FD4]" />
              Derniers devis
            </h2>
            <Link href="/admin/devis" className="text-xs text-[#00C8E0] hover:underline">Voir tous →</Link>
          </div>
          <div className="space-y-3">
            {recentDevis.map((d) => {
              const { label, class: cls } = statusConfig[d.status];
              return (
                <div key={d.id} className="card !p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">{d.id}</span>
                    <span className={`status-badge !text-[10px] !py-0.5 !px-2 ${cls}`}>{label}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#555F7A]">{d.client}</span>
                    <span className="text-sm font-bold text-[#00C8E0]">{d.amount.toLocaleString("fr-FR")}€</span>
                  </div>
                  <div className="text-xs text-[#555F7A] mt-1">{d.date}</div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="mt-4 space-y-2">
            <h3 className="text-xs font-semibold text-[#555F7A] uppercase tracking-wider mb-3">Actions rapides</h3>
            {[
              { label: "Ajouter un client", href: "/admin/clients", icon: Users },
              { label: "Créer un devis", href: "/admin/devis", icon: FileText },
              { label: "Gestion équipe", href: "/admin/equipe", icon: CreditCard },
            ].map(({ label, href, icon: Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(124,58,237,0.06)] border border-[rgba(124,58,237,0.12)] hover:border-[rgba(124,58,237,0.3)] hover:bg-[rgba(124,58,237,0.1)] transition-all text-sm text-[#A8B8D8] hover:text-white">
                <Icon size={15} className="text-[#7C3AED]" />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
