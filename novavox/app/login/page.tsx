"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Zap, AlertCircle, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    // Demo: redirect to client dashboard
    if (form.email === "admin@novavox.fr") {
      window.location.href = "/admin/dashboard";
    } else {
      window.location.href = "/client/dashboard";
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] flex">
      {/* Left Panel - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#0D1428] to-[#0A0E1A] items-center justify-center">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#1A6FD4] rounded-full opacity-15 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-[#00C8E0] rounded-full opacity-10 blur-[100px]" />
        </div>
        <div className="relative text-center p-12">
          <Link href="/" className="flex items-center justify-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center">
              <Zap size={24} className="text-white" />
            </div>
            <span className="text-2xl font-black">NOVA<span className="gradient-text">VOX</span></span>
          </Link>
          <h2 className="text-4xl font-black text-white mb-4 leading-tight">
            Votre espace <span className="gradient-text">créatif</span> privé
          </h2>
          <p className="text-[#A8B8D8] leading-relaxed mb-10">
            Suivez vos projets en temps réel, téléchargez vos livrables 
            et communiquez directement avec notre équipe.
          </p>
          {[
            "Tableau de bord personnalisé",
            "Suivi de projet en temps réel",
            "Messagerie directe avec l'équipe",
            "Espace fichiers & livrables",
            "Devis & factures en ligne",
          ].map((f) => (
            <div key={f} className="flex items-center gap-3 text-sm text-[#A8B8D8] mb-3">
              <div className="w-5 h-5 rounded-full bg-[rgba(0,200,224,0.2)] flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-[#00C8E0]" />
              </div>
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/" className="flex items-center gap-3 mb-10 lg:hidden justify-center">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <span className="text-xl font-black">NOVA<span className="gradient-text">VOX</span></span>
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-white mb-2">Connexion</h1>
            <p className="text-[#555F7A]">Accédez à votre espace client NOVAVOX</p>
          </div>

          {error && (
            <div className="mb-5 p-4 rounded-lg bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)] flex items-center gap-3 text-red-400 text-sm" role="alert">
              <AlertCircle size={16} className="flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="email" className="form-label">Adresse email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="form-input"
                placeholder="vous@exemple.fr"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="form-label !mb-0">Mot de passe</label>
                <a href="#" className="text-xs text-[#00C8E0] hover:underline">Mot de passe oublié ?</a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="form-input !pr-12"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#555F7A] hover:text-white transition-colors"
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full !justify-center !py-4"
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Se connecter <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[rgba(26,111,212,0.15)] text-center">
            <p className="text-sm text-[#555F7A]">
              Nouveau client ?{" "}
              <Link href="/register" className="text-[#00C8E0] font-medium hover:underline">
                Créer un compte
              </Link>
            </p>
          </div>

          {/* Demo hint */}
          <div className="mt-4 p-3 rounded-lg bg-[rgba(26,111,212,0.05)] border border-[rgba(26,111,212,0.15)] text-xs text-[#555F7A] text-center">
            <strong className="text-[#A8B8D8]">Démo :</strong> admin@novavox.fr → Admin / Autre email → Client
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-[#555F7A] hover:text-white transition-colors">
              ← Retour au site public
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
