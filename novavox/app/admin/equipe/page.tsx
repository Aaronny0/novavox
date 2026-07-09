import type { Metadata } from "next";
import { Users, Mail, Phone, Plus, Edit, FolderOpen } from "lucide-react";

export const metadata: Metadata = { title: "Gestion Équipe — Admin NOVAVOX" };

const team = [
  { id: 1, name: "Alexandre Martin", role: "Directeur Créatif", email: "alexandre@novavox.fr", phone: "+33 6 01 02 03 04", initials: "AM", color: "#1A6FD4", projects: 5, status: "active", skills: ["Direction artistique", "Branding", "Stratégie"] },
  { id: 2, name: "Camille Dupont", role: "Lead Designer UI/UX", email: "camille@novavox.fr", phone: "+33 6 05 06 07 08", initials: "CD", color: "#00C8E0", projects: 4, status: "active", skills: ["Figma", "UI/UX", "Prototypage"] },
  { id: 3, name: "Lucas Bernard", role: "Développeur Front-end", email: "lucas@novavox.fr", phone: "+33 6 09 10 11 12", initials: "LB", color: "#7C3AED", projects: 3, status: "active", skills: ["React", "Next.js", "TypeScript"] },
  { id: 4, name: "Emma Leclerc", role: "Designer Graphique", email: "emma@novavox.fr", phone: "+33 6 13 14 15 16", initials: "EL", color: "#059669", projects: 3, status: "active", skills: ["Illustrator", "InDesign", "Packaging"] },
  { id: 5, name: "Romain Petit", role: "Chef de Projet", email: "romain@novavox.fr", phone: "+33 6 17 18 19 20", initials: "RP", color: "#DC2626", projects: 6, status: "active", skills: ["Gestion", "Agile", "Client"] },
  { id: 6, name: "Inès Morel", role: "Stratège Digitale", email: "ines@novavox.fr", phone: "+33 6 21 22 23 24", initials: "IM", color: "#1565C0", projects: 2, status: "conge", skills: ["Social Media", "SEA", "Analytics"] },
];

const statusCfg: Record<string, { label: string; class: string }> = {
  active: { label: "Actif", class: "status-done" },
  conge:  { label: "En congé", class: "status-pending" },
};

export default function AdminEquipePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gestion de l&apos;Équipe</h1>
          <p className="text-[#555F7A] text-sm">{team.length} collaborateurs</p>
        </div>
        <button className="btn-primary !py-2.5 !px-5 !text-sm">
          <Plus size={14} /> Ajouter un membre
        </button>
      </div>

      {/* Summary */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Membres actifs", value: team.filter(m => m.status === "active").length, color: "#22C55E" },
          { label: "En congé", value: team.filter(m => m.status === "conge").length, color: "#FFA500" },
          { label: "Projets assignés", value: team.reduce((s, m) => s + m.projects, 0), color: "#1A6FD4" },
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

      {/* Team Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {team.map((member) => {
          const { label, class: cls } = statusCfg[member.status];
          return (
            <div key={member.id} className="card group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${member.color} 0%, #00C8E0 100%)` }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h2 className="font-semibold text-white text-sm">{member.name}</h2>
                    <p className="text-xs text-[#00C8E0]">{member.role}</p>
                  </div>
                </div>
                <span className={`status-badge !text-[10px] !py-0.5 !px-2 ${cls}`}>{label}</span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {member.skills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 text-[10px] rounded-full bg-[rgba(26,111,212,0.1)] text-[#A8B8D8] border border-[rgba(26,111,212,0.15)]">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Contact + Stats */}
              <div className="space-y-2 text-xs text-[#555F7A] mb-4">
                <div className="flex items-center gap-2"><Mail size={11} />{member.email}</div>
                <div className="flex items-center gap-2"><Phone size={11} />{member.phone}</div>
                <div className="flex items-center gap-2"><FolderOpen size={11} />{member.projects} projets actifs</div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-3 border-t border-[rgba(26,111,212,0.1)]">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Modifier">
                  <Edit size={12} /> Modifier
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Contacter">
                  <Mail size={12} /> Contacter
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
