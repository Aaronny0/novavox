"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Zap } from "lucide-react";

const navItems = [
  { label: "Accueil", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Identité Visuelle", href: "/services#identite" },
      { label: "Création Web", href: "/services#web" },
      { label: "Design Print", href: "/services#print" },
      { label: "Événementiel", href: "/services#evenementiel" },
      { label: "Applications Mobile", href: "/services#mobile" },
      { label: "Stratégie Digitale", href: "/services#digital" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "À Propos", href: "/a-propos" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" aria-label="NOVAVOX - Accueil">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] opacity-100 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap size={20} className="text-white" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-wide">
                NOVA<span className="gradient-text">VOX</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" ref={dropdownRef} aria-label="Navigation principale">
              {navItems.map((item) => (
                <div key={item.href} className="relative">
                  {item.children ? (
                    <>
                      <button
                        className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                          pathname === item.href
                            ? "text-[#00C8E0]"
                            : "text-[#A8B8D8] hover:text-white hover:bg-white/5"
                        }`}
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.href ? null : item.href
                          )
                        }
                        aria-expanded={activeDropdown === item.href}
                        aria-haspopup="true"
                      >
                        {item.label}
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            activeDropdown === item.href ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {activeDropdown === item.href && (
                        <div
                          className="absolute top-full left-0 mt-2 w-56 glass rounded-xl border border-[rgba(26,111,212,0.2)] shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden"
                          role="menu"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-3 text-sm text-[#A8B8D8] hover:text-white hover:bg-[rgba(26,111,212,0.1)] transition-colors"
                              role="menuitem"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        pathname === item.href
                          ? "text-[#00C8E0] bg-[rgba(0,200,224,0.08)]"
                          : "text-[#A8B8D8] hover:text-white hover:bg-white/5"
                      }`}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/login" className="btn-outline !py-2.5 !px-5 !text-sm">
                Se connecter
              </Link>
              <Link href="/contact" className="btn-primary !py-2.5 !px-5 !text-sm">
                Démarrer un projet
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-[#A8B8D8] hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            mobileOpen ? "max-h-screen" : "max-h-0"
          }`}
          aria-hidden={!mobileOpen}
        >
          <div className="glass border-t border-[rgba(26,111,212,0.15)] px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "text-[#00C8E0] bg-[rgba(0,200,224,0.08)]"
                      : "text-[#A8B8D8] hover:text-white hover:bg-white/5"
                  }`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 rounded-lg text-xs text-[#555F7A] hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 flex flex-col gap-2 border-t border-[rgba(26,111,212,0.15)]">
              <Link href="/login" className="btn-outline !w-full !justify-center !py-3">
                Se connecter
              </Link>
              <Link href="/contact" className="btn-primary !w-full !justify-center !py-3">
                Démarrer un projet
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
