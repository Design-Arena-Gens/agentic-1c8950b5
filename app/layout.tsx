import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pourquoi ton business ne grandit plus (la vraie raison)",
  description: "Stratégies de croissance pour entreprises | Comment débloquer la croissance | Business scaling tips | Conseils marketing pour PME",
  keywords: "croissance entreprise, business scaling, marketing PME, stratégies de croissance, débloquer croissance",
  openGraph: {
    title: "Pourquoi ton business ne grandit plus (la vraie raison)",
    description: "Découvre le test en 1 minute pour débloquer +20 à +40% de croissance en 90 jours",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
