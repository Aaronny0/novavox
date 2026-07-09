import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Eye, Clock, CheckCircle, TrendingUp, AlertCircle, Calendar, Search, Users } from "lucide-react";

export const metadata: Metadata = { title: "Gestion Projets — Admin NOVAVOX" };

const projects = [
  { id: 1, name: "Refonte Logo ACME", client: "Acme Business", type: "Identité Visuelle", status: "REVISION", progress: 60, deadline: "15 Jan 2026", manager: "Camille D." },
  { id: 2, name: "Site Vitrine TechCo", client: "TechCo SAS", type: "Création Web", status: "CONCEPTION", progress: 25, deadline: "28 Fév 2026", manager: "Lucas B." },
  { id: 3, name: "Brochures SalonExpo", client: "SalonExpo", type: "Design Print", status: "DELIVERY", progress: 95, deadline: "10 Jan 2026", manager: "Emma L." },
  { id: 4, name: "App Mobile FoodFast", client: "FoodFast", type: "Application Mobile", status: "BRIEF", progress: 10, deadline: "15 Mar 2026", manager: "Lucas B." },
  { id: 5, name: "Identité LuxeMode 2026", client: "LuxeMode", type: "Identité Visuelle", status: "REVISION", progress: 75, deadline: "20 Jan 2026", manager: "Camille D." },
  { id: 6, name: "Roll-ups BioNature", client: "BioNature", type: "Événementiel", status: "DELIVERY", progress: 100, deadline: "5 Jan 2026", manager: "Emma L." },
];

const statusConfig: Record<string, { label: string; class: string; icon: React.ElementType }> = {
  BRIEF:      { label: "Brief", class: "status-pending", icon: Clock },
  CONCEPTION: { label: "Conception", class: "status-active", icon: TrendingUp },
  REVISION:   { label: "Révisions", class: "status-active", icon: AlertCircle },
  DELIVERY:   { label: "Livraison", class: "status-done", icon: CheckCircle },
};

export default function AdminProjetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gestion Projets</h1>
          <p className="text-[#555F7A] text-sm">{projects.length} projets</p>
        </div>
        <button className="btn-primary !py-2.5 !px-5 !text-sm">
          <Plus size={14} /> Nouveau projet
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555F7A]" />
          <input type="text" placeholder="Rechercher un projet..." className="form-input !pl-11 !py-2.5 !text-sm" aria-label="Rechercher" />
        </div>
        {["Tous", "Brief", "Conception", "Révisions", "Livraison"].map((f) => (
          <button key={f} className={`px-4 py-2.5 rounded-lg text-xs font-medium transition-all ${f === "Tous" ? "bg-[#1A6FD4] text-white" : "bg-[rgba(26,111,212,0.08)] text-[#555F7A] hover:text-white hover:bg-[rgba(26,111,212,0.15)]"}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project) => {
          const { label, class: cls, icon: StatusIcon } = statusConfig[project.status];
          return (
            <div key={project.id} className="card group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="font-semibold text-white group-hover:text-[#00C8E0] transition-colors text-sm">{project.name}</h2>
                  <div className="text-xs text-[#555F7A] mt-1">{project.type}</div>
                </div>
                <span className={`status-badge !text-[10px] !py-0.5 !px-2 ${cls}`}>
                  <StatusIcon size={8} />
                  {label}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#555F7A] mb-3">
                <Users size={11} /> {project.client}
              </div>

              <div className="flex justify-between text-xs text-[#555F7A] mb-1.5">
                <span>Avancement</span>
                <span className="text-[#00C8E0]">{project.progress}%</span>
              </div>
              <div className="progress-bar mb-3">
                <div className="progress-fill" style={{ width: `${project.progress}%` }} />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[rgba(26,111,212,0.1)]">
                <div className="flex items-center gap-3 text-xs text-[#555F7A]">
                  <span className="flex items-center gap-1"><Calendar size={10} /> {project.deadline}</span>
                  <span>· {project.manager}</span>
                </div>
                <Link href={`/admin/projets/${project.id}`} className="p-1.5 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Voir le projet">
                  <Eye size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
