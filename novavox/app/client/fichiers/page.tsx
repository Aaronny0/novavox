import type { Metadata } from "next";
import { Upload, Download, FileText, Image, File } from "lucide-react";

export const metadata: Metadata = { title: "Fichiers & Livrables — Espace Client NOVAVOX" };

const files = [
  { id: 1, name: "logo_final_v3.svg", size: "48 Ko", type: "SVG", project: "Refonte Logo", date: "28 Déc 2025", isDelivery: true },
  { id: 2, name: "charte_graphique.pdf", size: "2.4 Mo", type: "PDF", project: "Refonte Logo", date: "28 Déc 2025", isDelivery: true },
  { id: 3, name: "photos_reference.zip", size: "14 Mo", type: "ZIP", project: "Site Vitrine", date: "20 Déc 2025", isDelivery: false },
  { id: 4, name: "brief_projet_logo.docx", size: "156 Ko", type: "DOCX", project: "Refonte Logo", date: "15 Déc 2025", isDelivery: false },
  { id: 5, name: "maquette_home.png", size: "3.1 Mo", type: "PNG", project: "Site Vitrine", date: "10 Jan 2026", isDelivery: true },
  { id: 6, name: "flyers_printemps_final.pdf", size: "5.8 Mo", type: "PDF", project: "Flyers Campagne", date: "3 Jan 2026", isDelivery: true },
];

const iconForType = (type: string) => {
  if (["PNG", "JPG", "SVG", "WEBP"].includes(type)) return Image;
  if (["PDF", "DOCX"].includes(type)) return FileText;
  return File;
};

export default function ClientFichiersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Espace Fichiers</h1>
          <p className="text-[#555F7A] text-sm">{files.length} fichiers · Triés par date</p>
        </div>
        <button className="btn-primary !py-2.5 !px-5 !text-sm">
          <Upload size={15} />
          Téléverser un fichier
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-[#555F7A]">
        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#00C8E0]" />Livrable NOVAVOX</div>
        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[rgba(26,111,212,0.4)]" />Votre upload</div>
      </div>

      {/* Files Table */}
      <div className="card !p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Liste des fichiers">
            <thead>
              <tr className="border-b border-[rgba(26,111,212,0.15)]">
                {["Fichier", "Projet", "Taille", "Type", "Date", ""].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-[#555F7A] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {files.map((file) => {
                const FileIcon = iconForType(file.type);
                return (
                  <tr key={file.id} className="border-b border-[rgba(26,111,212,0.08)] hover:bg-[rgba(26,111,212,0.04)] transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${file.isDelivery ? "bg-[rgba(0,200,224,0.1)]" : "bg-[rgba(26,111,212,0.1)]"}`}>
                          <FileIcon size={15} className={file.isDelivery ? "text-[#00C8E0]" : "text-[#1A6FD4]"} />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">{file.name}</div>
                          {file.isDelivery && (
                            <div className="text-xs text-[#00C8E0]">Livrable</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{file.project}</td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{file.size}</td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 text-xs rounded bg-[rgba(26,111,212,0.1)] text-[#A8B8D8]">{file.type}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-[#555F7A]">{file.date}</td>
                    <td className="px-5 py-4">
                      <button
                        className="flex items-center gap-1.5 text-xs text-[#1A6FD4] hover:text-[#00C8E0] transition-colors"
                        aria-label={`Télécharger ${file.name}`}
                      >
                        <Download size={13} />
                        Télécharger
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
