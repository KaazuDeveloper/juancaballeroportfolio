import type { Metadata, Viewport } from "next";
import { Document } from "@/components/Document";

export const metadata: Metadata = {
  metadataBase: new URL("https://juancaballero.vercel.app"),
  title: "Juan Caballero — Full stack developer",
  description:
    "Full stack developer in Córdoba, Spain. .NET, Angular, Flutter and software used every day by businesses across the province.",
  alternates: { canonical: "/en", languages: { es: "/", en: "/en" } },
  openGraph: {
    title: "Juan Caballero — Full stack developer",
    description:
      "Full stack developer in Córdoba, Spain. .NET, Angular, Flutter and software used every day.",
    locale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/en">) {
  return <Document lang="en">{children}</Document>;
}
