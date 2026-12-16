import type { Metadata, Viewport } from "next";
import { Document } from "@/components/Document";

export const metadata: Metadata = {
  metadataBase: new URL("https://juancaballero.vercel.app"),
  title: "Juan Caballero — Desarrollador fullstack",
  description:
    "Desarrollador fullstack en Córdoba. .NET, Angular, Flutter y software que se usa todos los días en negocios de toda la provincia.",
  alternates: { canonical: "/", languages: { es: "/", en: "/en" } },
  openGraph: {
    title: "Juan Caballero — Desarrollador fullstack",
    description:
      "Desarrollador fullstack en Córdoba. .NET, Angular, Flutter y software que se usa todos los días.",
    locale: "es_ES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <Document lang="es">{children}</Document>;
}
