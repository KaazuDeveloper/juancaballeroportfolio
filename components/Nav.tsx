"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Moon, Sun } from "lucide-react";
import { profile } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/theme";

const links = [
  { id: "proyectos", label: "Proyectos" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

export function Nav() {
  const active = useActiveSection();
  const { lang, t } = useI18n();
  const theme = useTheme();
  const other = lang === "es" ? "en" : "es";
  // Al cambiar de idioma se vuelve a la misma sección.
  const otherHref = `${other === "en" ? "/en" : "/"}${active && active !== "top" ? `#${active}` : ""}`;
  const round =
    "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-ink/[0.06] hover:text-ink max-[374px]:size-8";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4">
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="pointer-events-auto flex h-12 items-center gap-1 rounded-full max-[374px]:gap-0.5 border border-ink/[0.06] bg-card/85 dark:border-white/10 pl-1.5 pr-1.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-md"
      >
        <a href="#top" aria-label={t("Inicio")} className="hidden items-center sm:flex gap-2.5 sm:pr-2">
          <span className="flex size-9 items-center justify-center rounded-full bg-ink text-[13px] font-semibold tracking-[-0.02em] text-paper">
            JC
          </span>
          <span className="hidden text-[14px] font-semibold tracking-[-0.01em] md:block">
            {profile.name}
          </span>
        </a>

        <span aria-hidden className="mx-1 hidden h-5 w-px bg-line sm:block" />

        <ul className="flex items-center">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id} className="relative">
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    className="absolute inset-0 rounded-full bg-mist dark:bg-white/10"
                  />
                )}
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block whitespace-nowrap rounded-full px-2 py-1.5 text-[13px] transition-colors max-[374px]:px-[7px] max-[374px]:text-[12px] sm:px-3.5 sm:text-[14px] ${
                    isActive ? "text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {t(l.label)}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={otherHref}
          hrefLang={other}
          aria-label={other === "en" ? "View in English" : "Ver en español"}
          className={`${round} text-[13px] font-semibold`}
        >
          {other.toUpperCase()}
        </a>
        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={t(theme === "dark" ? "Activar modo claro" : "Activar modo oscuro")}
          className={round}
        >
          {theme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
        </button>

        <a
          href={profile.cv[lang]}
          download
          aria-label={t("Descargar CV")}
          className="ml-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-ink text-[13px] font-medium text-paper max-[374px]:size-8 max-[339px]:hidden sm:w-auto transition-opacity hover:opacity-85 sm:ml-1 sm:px-4 sm:text-[14px]"
        >
          <Download className="size-3.5" strokeWidth={2.4} />
          <span className="hidden sm:inline">CV</span>
        </a>
      </motion.nav>
    </header>
  );
}
