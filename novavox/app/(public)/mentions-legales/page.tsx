import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description: "Mentions légales et informations juridiques du site NOVAVOX.",
};

export default function MentionsLegalesPage() {
  return (
    <section className="section-padding pt-40">
      <div className="container-custom max-w-3xl">
        <h1 className="font-black mb-10">Mentions <span className="gradient-text">Légales</span></h1>
        
        <div className="space-y-8 text-[#A8B8D8] leading-relaxed">
          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Éditeur du site</h2>
            <p><strong className="text-white">Raison sociale :</strong> NOVAVOX SAS</p>
            <p><strong className="text-white">Capital social :</strong> 10 000 €</p>
            <p><strong className="text-white">SIRET :</strong> 123 456 789 00010</p>
            <p><strong className="text-white">RCS :</strong> Paris B 123 456 789</p>
            <p><strong className="text-white">Siège social :</strong> Paris, France</p>
            <p><strong className="text-white">Email :</strong> contact@novavox.fr</p>
            <p><strong className="text-white">Téléphone :</strong> +33 6 12 34 56 78</p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Directeur de la publication</h2>
            <p>Alexandre Martin, en qualité de Directeur Général de NOVAVOX SAS.</p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Hébergement</h2>
            <p><strong className="text-white">Hébergeur :</strong> Vercel Inc.</p>
            <p><strong className="text-white">Adresse :</strong> 340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis</p>
            <p><strong className="text-white">Site :</strong> https://vercel.com</p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des éléments constituant le site NOVAVOX (textes, graphismes, logiciels, photographies, 
              images, sons, plans, noms, logos, marques, créations et œuvres protégeables diverses, bases de données) 
              est la propriété exclusive de NOVAVOX SAS. Toute reproduction, représentation, modification, publication, 
              transmission, dénaturation, totale ou partielle du site ou de son contenu, par quelque procédé que ce soit, 
              et sur quelque support que ce soit est interdite.
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Limitation de responsabilité</h2>
            <p>
              NOVAVOX ne pourra être tenu responsable des dommages directs et indirects causés au matériel de 
              l&apos;utilisateur, lors de l&apos;accès au site internet, et résultant soit de l&apos;utilisation d&apos;un matériel 
              ne répondant pas aux spécifications indiquées, soit de l&apos;apparition d&apos;un bug ou d&apos;une incompatibilité.
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-white mb-4">Droit applicable</h2>
            <p>
              Tout litige en relation avec l&apos;utilisation du site www.novavox.fr est soumis au droit français. 
              Il est fait attribution exclusive de juridiction aux tribunaux compétents de Paris.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
