import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SINNERSORCERY\u2122 \u2014 Streetwear from the Dark Side",
  description: "Ropa streetwear dark y m\u00edstica. Drop AW26 disponible.",
  openGraph: {
    title: "SINNERSORCERY\u2122",
    description: "Ropa streetwear dark y m\u00edstica. Drop AW26 disponible.",
    type: "website",
    locale: "es_AR",
    siteName: "SINNERSORCERY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
