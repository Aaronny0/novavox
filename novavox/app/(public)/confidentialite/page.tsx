import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité — NOVAVOX",
  description: "Politique de confidentialité et traitement des données personnelles de NOVAVOX, conformément au RGPD.",
};

export default function ConfidentialitePage() {
  return (
    <section className="section-padding pt-40">
      <div className="container-custom max-w-3xl">
        <h1 className="font-black mb-10">Politique de <span className="gradient-text">Confidentialité</span></h1>
        
        <div className="space-y-8 text-[#A8B8D8] leading-relaxed">
          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Responsable du traitement</h2>
            <p>
              NOVAVOX SAS, immatriculée au RCS de Paris sous le numéro 123 456 789, 
              dont le siège social est situé à Paris, est responsable du traitement de vos données personnelles.
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Données collectées</h2>
            <p className="mb-3">Dans le cadre de l&apos;utilisation de nos services, nous collectons les données suivantes :</p>
            <ul className="list-disc list-inside space-y-1.5 text-sm">
              <li>Nom, prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone (optionnel)</li>
              <li>Données relatives à votre projet (type, budget)</li>
              <li>Messages et communications échangés</li>
              <li>Données de connexion (logs, adresse IP)</li>
            </ul>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Finalités du traitement</h2>
            <ul className="list-disc list-inside space-y-1.5 text-sm">
              <li>Répondre à vos demandes de contact et de devis</li>
              <li>Gérer la relation commerciale et les projets</li>
              <li>Envoyer notre newsletter (avec votre consentement)</li>
              <li>Améliorer nos services et l&apos;expérience utilisateur</li>
              <li>Respecter nos obligations légales</li>
            </ul>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Base légale</h2>
            <p>
              Le traitement de vos données est fondé sur votre consentement (formulaire de contact, newsletter) 
              et/ou l&apos;exécution du contrat (gestion des projets). Certains traitements reposent sur nos 
              obligations légales.
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Conservation des données</h2>
            <p>
              Vos données sont conservées pendant la durée nécessaire à la finalité pour laquelle elles ont été 
              collectées, généralement 3 ans à compter du dernier contact, ou selon les délais légaux applicables.
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Vos droits</h2>
            <p className="mb-3">Conformément au RGPD, vous disposez des droits suivants :</p>
            <ul className="list-disc list-inside space-y-1.5 text-sm">
              <li>Droit d&apos;accès à vos données</li>
              <li>Droit de rectification</li>
              <li>Droit à l&apos;effacement (&quot;droit à l&apos;oubli&quot;)</li>
              <li>Droit à la limitation du traitement</li>
              <li>Droit à la portabilité</li>
              <li>Droit d&apos;opposition</li>
              <li>Droit de retirer votre consentement à tout moment</li>
            </ul>
            <p className="mt-3">
              Pour exercer ces droits, contactez-nous à : <a href="mailto:dpo@novavox.fr" className="text-[#00C8E0] hover:underline">dpo@novavox.fr</a>
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Cookies</h2>
            <p>
              Notre site utilise des cookies essentiels au fonctionnement du site et, avec votre accord, 
              des cookies analytiques (mesure d&apos;audience). Vous pouvez gérer vos préférences via notre 
              bannière de consentement.
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Contact & réclamation</h2>
            <p>
              Pour toute question relative à vos données personnelles : <a href="mailto:dpo@novavox.fr" className="text-[#00C8E0] hover:underline">dpo@novavox.fr</a>
              <br />
              Vous avez également le droit d&apos;introduire une réclamation auprès de la CNIL : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-[#00C8E0] hover:underline">www.cnil.fr</a>
            </p>
          </div>

          <p className="text-xs text-[#555F7A]">Dernière mise à jour : Janvier 2026</p>
        </div>
      </div>
    </section>
  );
}
