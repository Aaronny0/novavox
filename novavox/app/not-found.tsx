import Link from "next/link";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0E1A] flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-[#1A6FD4] rounded-full opacity-10 blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-[#00C8E0] rounded-full opacity-8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(26,111,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(26,111,212,1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container-custom relative text-center">
        {/* 404 Number */}
        <div className="text-[160px] md:text-[220px] font-black leading-none gradient-text opacity-20 select-none mb-4 -mt-10">
          404
        </div>

        <div className="-mt-16 relative z-10">
          <div className="badge mb-6 inline-flex">
            <Search size={13} />
            Page introuvable
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
            Oups ! Cette page <span className="gradient-text">n&apos;existe pas</span>
          </h1>
          <p className="text-[#A8B8D8] text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            La page que vous recherchez a peut-être été déplacée, supprimée ou n&apos;a jamais existé. 
            Retournez à l&apos;accueil ou explorez nos services.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/" className="btn-primary !py-4 !px-8 !text-base group">
              <Home size={18} />
              <span>Retour à l&apos;accueil</span>
            </Link>
            <Link href="/contact" className="btn-outline !py-4 !px-8 !text-base group">
              <ArrowLeft size={16} />
              <span>Nous contacter</span>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-4 text-sm text-[#555F7A]">
            <span>Pages populaires :</span>
            {[
              { label: "Services", href: "/services" },
              { label: "Portfolio", href: "/portfolio" },
              { label: "Blog", href: "/blog" },
              { label: "À Propos", href: "/a-propos" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#A8B8D8] hover:text-[#00C8E0] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
