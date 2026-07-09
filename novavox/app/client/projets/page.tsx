import type { Metadata } from "next";
import Link from "next/link";
import { Clock, CheckCircle, TrendingUp, AlertCircle, ArrowRight, Calendar } from "lucide-react";

export const metadata: Metadata = { title: "Mes Projets — Espace Client NOVAVOX" };

const steps = ["Brief validé", "Conception", "Révisions", "Livraison finale"];

const projects = [
  {
    id: 1, name: "Refonte Logo & Identité", type: "Identité Visuelle",
    status: "REVISION", currentStep: 2, progress: 60,
    deadline: "15 Jan 2026", manager: "Camille Dupont",
    description: "Création d'une nouvelle identité visuelle complète incluant logo, charte graphique et déclinaisons."
  },
  {
    id: 2, name: "Site Vitrine ACME", type: "Création Web",
    status: "CONCEPTION", currentStep: 1, progress: 35,
    deadline: "28 Fév 2026", manager: "Lucas Bernard",
    description: "Développement d'un site vitrine moderne avec section blog et formulaire de contact."
  },
  {
    id: 3, name: "Flyers Campagne Printemps", type: "Design Print",
    status: "DELIVERY", currentStep: 3, progress: 90,
    deadline: "5 Jan 2026", manager: "Emma Leclerc",
    description: "Design de flyers A5 recto-verso pour la campagne promotionnelle du printemps."
  },
];

const statusConfig: Record<string, { label: string; class: string; icon: React.ElementType }> = {
  BRIEF:      { label: "Brief", class: "status-pending", icon: Clock },
  CONCEPTION: { label: "Conception", class: "status-active", icon: TrendingUp },
  REVISION:   { label: "Révisions", class: "status-active", icon: AlertCircle },
  DELIVERY:   { label: "Livraison", class: "status-done", icon: CheckCircle },
};

export default function ClientProjetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Mes Projets</h1>
          <p className="text-[#555F7A] text-sm">3 projets en cours</p>
        </div>
        <Link href="/client/services" className="btn-primary !py-2.5 !px-5 !text-sm">
          Nouveau projet <ArrowRight size={14} />
        </Link>
      </div>

      <div className="space-y-5">
        {projects.map((project) => {
          const { label, class: cls, icon: StatusIcon } = statusConfig[project.status] || statusConfig.BRIEF;
          return (
            <div key={project.id} className="card">
              <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                <div>
                  <h2 className="font-semibold text-white text-lg">{project.name}</h2>
                  <div className="flex items-center gap-3 mt-1 text-sm text-[#555F7A]">
                    <span>{project.type}</span>
                    <span>•</span>
                    <span>Chef de projet : {project.manager}</span>
                  </div>
                </div>
                <span className={`status-badge ${cls}`}>
                  <StatusIcon size={10} />
                  {label}
                </span>
              </div>

              <p className="text-sm text-[#555F7A] mb-5 leading-relaxed">{project.description}</p>

              {/* Progress Steps */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  {steps.map((step, i) => (
                    <div key={step} className="flex-1 flex flex-col items-center relative">
                      {i < steps.length - 1 && (
                        <div className={`absolute top-3.5 left-1/2 w-full h-0.5 ${i < project.currentStep ? "bg-[#1A6FD4]" : "bg-[rgba(26,111,212,0.2)]"}`} />
                      )}
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold z-10 ${
                        i < project.currentStep ? "bg-[#1A6FD4] text-white"
                        : i === project.currentStep ? "bg-[#00C8E0] text-white"
                        : "bg-[rgba(26,111,212,0.1)] text-[#555F7A] border border-[rgba(26,111,212,0.2)]"
                      }`}>
                        {i < project.currentStep ? <CheckCircle size={14} /> : i + 1}
                      </div>
                      <span className="text-[10px] text-[#555F7A] mt-1.5 text-center hidden sm:block">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex-1">
                  <div className="flex justify-between text-xs text-[#555F7A] mb-1.5">
                    <span>Avancement global</span>
                    <span className="text-[#00C8E0]">{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#555F7A]">
                  <Calendar size={12} />
                  {project.deadline}
                </div>
                <Link href={`/client/projets/${project.id}`} className="btn-outline !py-2 !px-4 !text-xs">
                  Voir le projet
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
