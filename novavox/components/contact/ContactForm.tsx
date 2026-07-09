"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

const projectTypes = [
  "Logo & Identité Visuelle",
  "Site Web Vitrine",
  "Site E-commerce",
  "Application Mobile",
  "Design Print",
  "Événementiel",
  "Stratégie Digitale",
  "Autre",
];

const budgets = [
  "< 500€",
  "500€ – 1 000€",
  "1 000€ – 3 000€",
  "3 000€ – 10 000€",
  "> 10 000€",
  "À définir ensemble",
];

type FormState = "idle" | "loading" | "success" | "error";

const Field = ({ name, label, error, children }: { name: string; label: string; error?: string; children: React.ReactNode }) => (
  <div>
    <label htmlFor={name} className="form-label">{label}</label>
    {children}
    {error && (
      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1" role="alert">
        <AlertCircle size={12} /> {error}
      </p>
    )}
  </div>
);

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    message: "",
    consent: false,
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = "Le prénom est requis";
    if (!form.lastName.trim()) newErrors.lastName = "Le nom est requis";
    if (!form.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "L'email n'est pas valide";
    }
    if (!form.projectType) newErrors.projectType = "Veuillez sélectionner un type de projet";
    if (!form.message.trim() || form.message.trim().length < 20) {
      newErrors.message = "Le message doit faire au moins 20 caractères";
    }
    if (!form.consent) newErrors.consent = "Vous devez accepter la politique de confidentialité";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setState("loading");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setState("success");
  };

  if (state === "success") {
    return (
      <div className="card text-center py-16" role="alert">
        <div className="w-20 h-20 rounded-full bg-[rgba(34,197,94,0.15)] flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Message envoyé !</h3>
        <p className="text-[#A8B8D8] mb-6 max-w-sm mx-auto">
          Merci pour votre message. Notre équipe vous recontactera dans les 24 heures.
        </p>
        <button
          onClick={() => { setState("idle"); setForm({ firstName: "", lastName: "", email: "", phone: "", projectType: "", budget: "", message: "", consent: false }); }}
          className="btn-primary !inline-flex"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Formulaire de contact NOVAVOX">
      <div className="card space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <Field name="firstName" label="Prénom *" error={errors.firstName}>
            <input
              id="firstName"
              type="text"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              className={`form-input ${errors.firstName ? "!border-red-500" : ""}`}
              placeholder="Jean"
              autoComplete="given-name"
            />
          </Field>
          <Field name="lastName" label="Nom *" error={errors.lastName}>
            <input
              id="lastName"
              type="text"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className={`form-input ${errors.lastName ? "!border-red-500" : ""}`}
              placeholder="Dupont"
              autoComplete="family-name"
            />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Field name="email" label="Email *" error={errors.email}>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`form-input ${errors.email ? "!border-red-500" : ""}`}
              placeholder="jean@exemple.fr"
              autoComplete="email"
            />
          </Field>
          <Field name="phone" label="Téléphone" error={errors.phone}>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="form-input"
              placeholder="+33 6 12 34 56 78"
              autoComplete="tel"
            />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Field name="projectType" label="Type de projet *" error={errors.projectType}>
            <select
              id="projectType"
              value={form.projectType}
              onChange={(e) => setForm({ ...form, projectType: e.target.value })}
              className={`form-input ${errors.projectType ? "!border-red-500" : ""}`}
            >
              <option value="">Sélectionnez...</option>
              {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field name="budget" label="Budget indicatif" error={errors.budget}>
            <select
              id="budget"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className="form-input"
            >
              <option value="">Sélectionnez...</option>
              {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </Field>
        </div>

        <Field name="message" label="Décrivez votre projet *" error={errors.message}>
          <textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`form-input resize-none ${errors.message ? "!border-red-500" : ""}`}
            placeholder="Parlez-nous de votre projet, vos objectifs, votre audience cible..."
          />
        </Field>

        {/* Consent */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative mt-0.5 flex-shrink-0">
              <input
                type="checkbox"
                id="consent"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="sr-only"
              />
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${form.consent ? "bg-[#1A6FD4] border-[#1A6FD4]" : "border-[rgba(26,111,212,0.4)] group-hover:border-[#1A6FD4]"}`}>
                {form.consent && <CheckCircle size={12} className="text-white" />}
              </div>
            </div>
            <span className="text-sm text-[#555F7A]">
              J&apos;accepte que NOVAVOX traite mes données personnelles pour répondre à ma demande, conformément à la{" "}
              <a href="/confidentialite" className="text-[#00C8E0] hover:underline">politique de confidentialité</a>. *
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1 ml-8" role="alert">
              <AlertCircle size={12} /> {errors.consent}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={state === "loading"}
          className="btn-primary w-full !justify-center !py-4"
          aria-busy={state === "loading"}
        >
          {state === "loading" ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              <Send size={16} />
              Envoyer ma demande
            </>
          )}
        </button>

        <p className="text-xs text-[#555F7A] text-center">
          * Champs obligatoires — Réponse garantie sous 24h ouvrées
        </p>
      </div>
    </form>
  );
}
