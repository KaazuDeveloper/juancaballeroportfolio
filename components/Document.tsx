import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import type { Lang } from "@/lib/i18n";

// Apple devices render SF Pro via -apple-system; Inter is the closest fallback elsewhere.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/* Pone el tema guardado antes de pintar, para que no haya un destello blanco. */
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;

export function Document({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
