"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { en } from "./en";

export type Lang = "es" | "en";

const LangContext = createContext<Lang>("es");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const translate = (lang: Lang, text: string) => (lang === "en" ? (en[text] ?? text) : text);

/* Traduce todos los textos de un objeto o lista, conservando su forma. */
function localize<T>(lang: Lang, value: T): T {
  if (typeof value === "string") return translate(lang, value) as T;
  if (Array.isArray(value)) return value.map((v) => localize(lang, v)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(lang, v)])) as T;
  }
  return value;
}

/* `t` traduce un texto; `tr`, los textos de un objeto o lista de datos. */
export function useI18n() {
  const lang = useContext(LangContext);
  return useMemo(
    () => ({
      lang,
      t: (text: string) => translate(lang, text),
      tr: <T,>(value: T) => localize(lang, value),
    }),
    [lang],
  );
}
