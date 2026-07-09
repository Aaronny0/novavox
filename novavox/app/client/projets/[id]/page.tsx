import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Clock, CheckCircle, TrendingUp, Calendar,
  FileText, MessageSquare, Download, User,
} from "lucide-react";

export const metadata: Metadata = { title: "Détail du projet — Espace Client NOVAVOX" };

const steps = [
  { label: "Brief validé", date: "15 Déc 2025", done: true },
  { label: "Conception", date: "22 Déc 2025", done: true },
  { label: "Révisions", date: "En cours", done: false, current: true },
  { label: "Livraison finale", date: "—", done: false },
];

const files = [
  { name: "logo_v3_final.svg", size: "48 Ko", date: "28 Déc", type: "SVG" },
  { name: "charte_graphique.pdf", size: "2.4 Mo", date: "28 Déc", type: "PDF" },
  { name: "moodboard.png", size: "1.2 Mo", date: "18 Déc", type: "PNG" },
];

const activities = [
  { action: "Livrable ajouté", detail: "logo_v3_final.svg", time: "Il y a 2h", user: "Camille D." },
  { action: "Commentaire", detail: "Ajustement typo validé", time: "Hier", user: "Client" },
  { action: "Étape terminée", detail: "Phase Conception", time: "22 Déc", user: "Système" },
  { action: "Projet créé", detail: "Brief validé par le client", time: "15 Déc", user: "Romain P." },
];

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      {/* Back + Title */}
      <div className="flex items-center gap-4">
        <Link href="/client/projets" className="p-2 rounded-lg hover:bg-white/5 text-[#555F7A] hover:text-white transition-colors" aria-label="Retour">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Refonte Logo & Identité</h1>
          <div className="flex items-center gap-3 text-sm text-[#555F7A] mt-1">
            <span>Projet #{id}</span>
            <span>•</span>
            <span>Identité Visuelle</span>
            <span>•</span>
            <span className="flex items-center gap-1"><User size={12} /> Camille Dupont</span>
          </div>
        </div>
      </div>

      {/* Progress + Status */}
      <div className="card">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h2 className="font-semibold text-white">Avancement du projet</h2>
            <p className="text-xs text-[#555F7A] mt-1">Dernière mise à jour il y a 2 heures</p>
          </div>
          <span className="status-badge status-active">
            <TrendingUp size={10} />
            Révisions
          </span>
        </div>

        {/* Timeline */}
        <div className="relative">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-start gap-4 mb-6 last:mb-0">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  step.done ? "bg-[#22C55E] text-white" :
                  step.current ? "bg-[#00C8E0] text-white animate-pulse" :
                  "bg-[rgba(26,111,212,0.1)] text-[#555F7A] border border-[rgba(26,111,212,0.2)]"
                }`}>
                  {step.done ? <CheckCircle size={16} /> : i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-0.5 h-8 mt-1 ${step.done ? "bg-[#22C55E]" : "bg-[rgba(26,111,212,0.2)]"}`} />
                )}
              </div>
              <div className="pt-1">
                <div className={`text-sm font-medium ${step.done ? "text-white" : step.current ? "text-[#00C8E0]" : "text-[#555F7A]"}`}>
                  {step.label}
                </div>
                <div className="text-xs text-[#555F7A] mt-0.5 flex items-center gap-1">
                  <Calendar size={10} /> {step.date}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-4 pt-4 border-t border-[rgba(26,111,212,0.15)]">
          <div className="flex justify-between text-xs text-[#555F7A] mb-2">
            <span>Progression globale</span>
            <span className="text-[#00C8E0] font-medium">60%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "60%" }} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Files */}
        <div className="card">
          <h2 className="font-semibold text-white flex items-center gap-2 mb-4">
            <FileText size={18} className="text-[#1A6FD4]" />
            Fichiers du projet
          </h2>
          <div className="space-y-3">
            {files.map((file) => (
              <div key={file.name} className="flex items-center justify-between p-3 rounded-xl bg-[rgba(26,111,212,0.06)] border border-[rgba(26,111,212,0.12)]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(0,200,224,0.1)] flex items-center justify-center">
                    <FileText size={14} className="text-[#00C8E0]" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{file.name}</div>
                    <div className="text-xs text-[#555F7A]">{file.size} · {file.date}</div>
                  </div>
                </div>
                <button className="p-2 rounded-lg text-[#1A6FD4] hover:text-[#00C8E0] hover:bg-white/5 transition-colors" aria-label={`Télécharger ${file.name}`}>
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="card">
          <h2 className="font-semibold text-white flex items-center gap-2 mb-4">
            <Clock size={18} className="text-[#1A6FD4]" />
            Activité récente
          </h2>
          <div className="space-y-4">
            {activities.map((act, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#1A6FD4] mt-2 flex-shrink-0" />
                <div>
                  <div className="text-sm text-white">
                    <span className="font-medium">{act.action}</span>
                    {" — "}
                    <span className="text-[#A8B8D8]">{act.detail}</span>
                  </div>
                  <div className="text-xs text-[#555F7A] mt-0.5">{act.user} · {act.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Link href="/client/messagerie" className="btn-primary !py-2.5 !px-5 !text-sm">
          <MessageSquare size={14} /> Envoyer un message
        </Link>
        <Link href="/client/fichiers" className="btn-outline !py-2.5 !px-5 !text-sm">
          <FileText size={14} /> Voir tous les fichiers
        </Link>
      </div>
    </div>
  );
}
