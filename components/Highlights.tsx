"use client";

import { useI18n } from "@/lib/i18n";

export function Highlights() {
  const { t } = useI18n();
  return (
    <section className="bg-paper px-5 py-20 md:py-28">
      <div className="mx-auto max-w-[820px] text-center">
        <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
          {t("De la base de datos")}
          <br />
          {t("a la pantalla.")}
        </h2>
        <p className="mt-6 text-pretty text-[19px] leading-[1.45] text-ink-2 md:text-[21px]">
          {t(
            "He trabajado en tres empresas, dos en Córdoba y una en Italia, haciendo software para Windows, web, Android e iOS. Hablo español, inglés e italiano.",
          )}
        </p>
      </div>
    </section>
  );
}
