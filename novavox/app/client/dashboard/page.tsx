import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard, FolderOpen, MessageSquare, CreditCard,
  Clock, CheckCircle, AlertCircle, ArrowRight, TrendingUp,
  FileText, Bell,
} from "lucide-react";

export const metadata: Metadata = { title: "Tableau de bord — Espace Client NOVAVOX" };

const projects = [
  { id: 1, name: "Refonte Logo", type: "Identité Visuelle", status: "REVISION", progress: 60, deadline: "15 Jan 2026" },
  { id: 2, name: "Site Vitrine", type: "Création Web", status: "CONCEPTION", progress: 35, deadline: "28 Fév 2026" },
  { id: 3, name: "Flyers Printemps", type: "Design Print", status: "DELIVERY", progress: 90, deadline: "5 Jan 2026" },
];

const statusConfig: Record<string, { label: string; class: string; icon: React.ElementType }> = {
  BRIEF:      { label: "Brief", class: "status-pending", icon: Clock },
  CONCEPTION: { label: "Conception", class: "status-active", icon: TrendingUp },
  REVISION:   { label: "Révisions", class: "status-active", icon: AlertCircle },
  DELIVERY:   { label: "Livraison", class: "status-done", icon: CheckCircle },
  COMPLETED:  { label: "Terminé", class: "status-done", icon: CheckCircle },
};

const notifications = [
  { id: 1, text: "Nouveau livrable disponible sur votre projet Flyers", time: "Il y a 2h", isNew: true },
  { id: 2, text: "Révision validée — Phase conception démarrée", time: "Hier", isNew: true },
  { id: 3, text: "Devis #DEV-024 en attente de votre validation", time: "2 jan", isNew: false },
];

export default function ClientDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Bonjour, Acme Business 👋</h1>
          <p className="text-[#555F7A] text-sm">Voici un aperçu de l&apos;activité de votre compte.</p>
        </div>
        <Link href="/client/services" className="btn-primary !py-2.5 !px-5 !text-sm">
          Nouvelle demande <ArrowRight size={14} />
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Projets en cours", value: "3", icon: FolderOpen, color: "#1A6FD4", sub: "2 en révision" },
          { label: "Messages non lus", value: "5", icon: MessageSquare, color: "#00C8E0", sub: "Depuis hier" },
          { label: "Factures en attente", value: "1", icon: CreditCard, color: "#FFA500", sub: "450€ à régler" },
          { label: "Projets terminés", value: "12", icon: CheckCircle, color: "#22C55E", sub: "Depuis 2023" },
        ].map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className="card">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20`, color }}>
                <Icon size={20} />
              </div>
              <span className="text-2xl font-black" style={{ color }}>{value}</span>
            </div>
            <div className="text-sm font-medium text-white">{label}</div>
            <div className="text-xs text-[#555F7A] mt-0.5">{sub}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Projects */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <LayoutDashboard size={18} className="text-[#1A6FD4]" />
              Mes projets en cours
            </h2>
            <Link href="/client/projets" className="text-xs text-[#00C8E0] hover:underline">
              Voir tous →
            </Link>
          </div>
          {projects.map((project) => {
            const { label, class: cls, icon: StatusIcon } = statusConfig[project.status] || statusConfig.BRIEF;
            return (
              <Link key={project.id} href={`/client/projets/${project.id}`} className="card block hover:no-underline group">
                <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-[#00C8E0] transition-colors">{project.name}</h3>
                    <span className="text-xs text-[#555F7A]">{project.type}</span>
                  </div>
                  <span className={`status-badge ${cls}`}>
                    <StatusIcon size={10} />
                    {label}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#555F7A] mb-2">
                  <span>Avancement</span>
                  <span className="text-[#00C8E0] font-medium">{project.progress}%</span>
                </div>
                <div className="progress-bar mb-3">
                  <div className="progress-fill" style={{ width: `${project.progress}%` }} />
                </div>
                <div className="flex items-center gap-1 text-xs text-[#555F7A]">
                  <Clock size={11} />
                  Échéance : {project.deadline}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <Bell size={18} className="text-[#1A6FD4]" />
              Notifications
            </h2>
            <span className="badge !text-xs">2 nouvelles</span>
          </div>
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div key={notif.id} className={`card !p-4 ${notif.isNew ? "border-[rgba(0,200,224,0.3)]" : ""}`}>
                {notif.isNew && (
                  <div className="flex items-center gap-1.5 text-xs text-[#00C8E0] font-medium mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00C8E0]" />
                    Nouveau
                  </div>
                )}
                <p className="text-xs text-[#A8B8D8] leading-relaxed">{notif.text}</p>
                <div className="text-xs text-[#555F7A] mt-2">{notif.time}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-4 space-y-2">
            <h3 className="text-xs font-semibold text-[#555F7A] uppercase tracking-wider mb-3">Actions rapides</h3>
            {[
              { label: "Soumettre une demande", href: "/client/services", icon: FileText },
              { label: "Voir mes fichiers", href: "/client/fichiers", icon: FolderOpen },
              { label: "Messagerie", href: "/client/messagerie", icon: MessageSquare },
            ].map(({ label, href, icon: Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(26,111,212,0.06)] border border-[rgba(26,111,212,0.12)] hover:border-[rgba(26,111,212,0.3)] hover:bg-[rgba(26,111,212,0.1)] transition-all text-sm text-[#A8B8D8] hover:text-white">
                <Icon size={15} className="text-[#1A6FD4]" />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
