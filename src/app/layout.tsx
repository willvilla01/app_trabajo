import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "ServiConnect - La red de profesionales",
  description: "Encuentra la mejor ayuda técnica para tus proyectos del hogar y oficina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="main-layout">
          {children}
        </main>
      </body>
    </html>
  );
}
