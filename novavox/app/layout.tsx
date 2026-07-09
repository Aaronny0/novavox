import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NOVAVOX — Agence de Communication & Design Créatif",
    template: "%s | NOVAVOX",
  },
  description:
    "NOVAVOX est votre agence créative spécialisée en identité visuelle, création de sites web, design graphique et stratégie de communication digitale.",
  keywords: ["agence créative", "design graphique", "création de site web", "identité visuelle", "communication digitale", "NOVAVOX"],
  authors: [{ name: "NOVAVOX" }],
  creator: "NOVAVOX",
  metadataBase: new URL("https://novavox.fr"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://novavox.fr",
    siteName: "NOVAVOX",
    title: "NOVAVOX — Agence de Communication & Design Créatif",
    description: "Votre partenaire créatif pour donner vie à votre identité de marque.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVAVOX — Agence de Communication & Design Créatif",
    description: "Votre partenaire créatif pour donner vie à votre identité de marque.",
    creator: "@novavox",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-[#0A0E1A] text-[#E8F4FF] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
