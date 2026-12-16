import type { MetadataRoute } from "next";

const base = "https://juancaballero.vercel.app";
const languages = { es: base, en: `${base}/en` };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, alternates: { languages } },
    { url: `${base}/en`, alternates: { languages } },
  ];
}
