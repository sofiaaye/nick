import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Connexion à votre espace | Nickel",
  description:
    "Connectez-vous à votre espace Nickel avec l'identifiant situé au dos de votre carte.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* ⬇️ FAVICON : place ton favicon dans /public/favicon.ico */}
        <link rel="icon" href="/logo-banque-nickel.jpg" />
      </head>
      <body>{children}</body>
    </html>
  );
}