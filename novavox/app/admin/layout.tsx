"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, FolderOpen, FileText,
  CreditCard, Zap, Menu, Bell, LogOut, Settings,
  ChevronDown, UserCog, Briefcase,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
  { icon: Users, label: "Clients", href: "/admin/clients" },
  { icon: FolderOpen, label: "Projets", href: "/admin/projets" },
  { icon: FileText, label: "Devis", href: "/admin/devis" },
  { icon: Briefcase, label: "Services", href: "/admin/services" },
  { icon: UserCog, label: "Équipe", href: "/admin/equipe" },
  { icon: CreditCard, label: "Facturation", href: "/admin/facturation" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#0A0E1A] flex">
      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        aria-label="Navigation admin"
      >
        <div className="px-6 mb-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#00C8E0] flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-sm block">NOVA<span className="gradient-text">VOX</span></span>
              <span className="text-[10px] text-[#555F7A] font-medium uppercase tracking-wider">Admin</span>
            </div>
          </Link>
        </div>

        {/* Admin User */}
        <div className="mx-4 mb-6 p-3 rounded-xl bg-[rgba(124,58,237,0.08)] border border-[rgba(124,58,237,0.2)]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#00C8E0] flex items-center justify-center text-xs font-bold text-white">
              AM
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">Alexandre Martin</div>
              <div className="text-xs text-[#555F7A] truncate">Directeur Créatif</div>
            </div>
          </div>
        </div>

        <div className="px-3 mb-2">
          <span className="text-[10px] font-semibold text-[#555F7A] uppercase tracking-wider px-3">Gestion</span>
        </div>

        <nav>
          {navItems.map(({ icon: Icon, label, href }) => (
            <Link
              key={href}
              href={href}
              className={`sidebar-item ${pathname === href || pathname.startsWith(href + "/") ? "active" : ""}`}
              aria-current={pathname === href ? "page" : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[rgba(26,111,212,0.15)]">
          <Link href="/admin/settings" className="sidebar-item !px-3 !py-2.5">
            <Settings size={16} />
            <span className="text-xs">Paramètres</span>
          </Link>
          <Link href="/login" className="sidebar-item !px-3 !py-2.5 text-red-400">
            <LogOut size={16} />
            <span className="text-xs">Déconnexion</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-[260px] flex flex-col min-h-screen">
        <header className="h-16 border-b border-[rgba(26,111,212,0.15)] bg-[#060910] flex items-center justify-between px-6 sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Ouvrir la navigation"
          >
            <Menu size={20} />
          </button>
          <div className="hidden lg:block">
            <div className="text-sm text-[#555F7A]">Back-office NOVAVOX</div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#7C3AED] rounded-full" />
            </button>
            <button
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-expanded={userMenuOpen}
              aria-label="Menu admin"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#00C8E0] flex items-center justify-center text-xs font-bold text-white">AM</div>
              <ChevronDown size={14} className={`text-[#555F7A] transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6" role="main">
          {children}
        </main>
      </div>
    </div>
  );
}
