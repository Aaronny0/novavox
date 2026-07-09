"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Zap, AlertCircle, ArrowRight, CheckCircle } from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({ company: "", firstName: "", lastName: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.company || !form.firstName || !form.lastName || !form.email || !form.password) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    if (form.password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    window.location.href = "/client/dashboard";
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] flex">
      {/* Left Panel */}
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
            Rejoignez l&apos;aventure <span className="gradient-text">créative</span>
          </h2>
          <p className="text-[#A8B8D8] leading-relaxed mb-10">
            Créez votre compte et accédez à un espace dédié pour gérer vos projets, 
            télécharger vos livrables et communiquer avec notre équipe.
          </p>
          {[
            "Espace projet dédié",
            "Suivi en temps réel",
            "Livrables haute qualité",
            "Support prioritaire",
          ].map((f) => (
            <div key={f} className="flex items-center gap-3 text-sm text-[#A8B8D8] mb-3">
              <CheckCircle size={14} className="text-[#00C8E0] flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-3 mb-10 lg:hidden justify-center">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A6FD4] to-[#00C8E0] flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <span className="text-xl font-black">NOVA<span className="gradient-text">VOX</span></span>
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-white mb-2">Créer un compte</h1>
            <p className="text-[#555F7A]">Renseignez vos informations pour démarrer</p>
          </div>

          {error && (
            <div className="mb-5 p-4 rounded-lg bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)] flex items-center gap-3 text-red-400 text-sm" role="alert">
              <AlertCircle size={16} className="flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="company" className="form-label">Nom de l&apos;entreprise *</label>
              <input id="company" type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="form-input" placeholder="Mon Entreprise SAS" autoComplete="organization" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="form-label">Prénom *</label>
                <input id="firstName" type="text" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="form-input" placeholder="Jean" autoComplete="given-name" />
              </div>
              <div>
                <label htmlFor="lastName" className="form-label">Nom *</label>
                <input id="lastName" type="text" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="form-input" placeholder="Dupont" autoComplete="family-name" />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="form-label">Adresse email *</label>
              <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="form-input" placeholder="vous@exemple.fr" autoComplete="email" />
            </div>

            <div>
              <label htmlFor="password" className="form-label">Mot de passe *</label>
              <div className="relative">
                <input id="password" type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="form-input !pr-12" placeholder="Min. 8 caractères" autoComplete="new-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#555F7A] hover:text-white transition-colors" aria-label={showPassword ? "Masquer" : "Afficher"}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="form-label">Confirmer le mot de passe *</label>
              <input id="confirmPassword" type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="form-input" placeholder="••••••••" autoComplete="new-password" />
            </div>

            <button type="submit" disabled={isLoading} className="btn-primary w-full !justify-center !py-4">
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Créer mon compte <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[rgba(26,111,212,0.15)] text-center">
            <p className="text-sm text-[#555F7A]">
              Déjà un compte ?{" "}
              <Link href="/login" className="text-[#00C8E0] font-medium hover:underline">Se connecter</Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link href="/" className="text-xs text-[#555F7A] hover:text-white transition-colors">← Retour au site public</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
