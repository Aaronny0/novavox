"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FolderOpen, MessageSquare, FileText, CreditCard,
  Zap, Menu, Bell, LogOut, Settings, ChevronDown,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Tableau de bord", href: "/client/dashboard" },
  { icon: FolderOpen, label: "Mes projets", href: "/client/projets" },
  { icon: FileText, label: "Services", href: "/client/services" },
  { icon: MessageSquare, label: "Messagerie", href: "/client/messagerie" },
  { icon: FileText, label: "Fichiers", href: "/client/fichiers" },
  { icon: CreditCard, label: "Facturation", href: "/client/facturation" },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#0A0E1A] flex">
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        aria-label="Navigation client"
      >
        {/* Logo */}
        <div className="px-6 mb-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <span className="font-bold text-sm">NOVA<span className="gradient-text">VOX</span></span>
          </Link>
        </div>

        {/* User info */}
        <div className="mx-4 mb-6 p-3 rounded-xl bg-[rgba(26,111,212,0.08)] border border-[rgba(26,111,212,0.15)]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center text-xs font-bold text-white">
              AB
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">Acme Business</div>
              <div className="text-xs text-[#555F7A] truncate">client@acme.fr</div>
            </div>
          </div>
        </div>

        <div className="px-3 mb-2">
          <span className="text-[10px] font-semibold text-[#555F7A] uppercase tracking-wider px-3">Navigation</span>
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
          <Link href="/client/settings" className="sidebar-item !px-3 !py-2.5">
            <Settings size={16} />
            <span className="text-xs">Paramètres</span>
          </Link>
          <Link href="/login" className="sidebar-item !px-3 !py-2.5 !text-red-400 !hover:text-red-300">
            <LogOut size={16} />
            <span className="text-xs">Déconnexion</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-[260px] flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="h-16 border-b border-[rgba(26,111,212,0.15)] bg-[#060910] flex items-center justify-between px-6 sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Ouvrir la navigation"
          >
            <Menu size={20} />
          </button>
          <div className="hidden lg:block">
            <div className="text-sm text-[#555F7A]">Espace Client</div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#00C8E0] rounded-full" aria-label="Nouvelles notifications" />
            </button>
            <button
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-expanded={userMenuOpen}
              aria-label="Menu utilisateur"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center text-xs font-bold text-white">
                AB
              </div>
              <ChevronDown size={14} className={`text-[#555F7A] transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6" role="main">
          {children}
        </main>
      </div>
    </div>
  );
}
