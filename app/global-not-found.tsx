import type { Metadata } from "next";
import { Document } from "@/components/Document";
import { PillButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Página no encontrada — Juan Caballero",
  description: "Esta página no existe.",
};

export default function GlobalNotFound() {
  return (
    <Document lang="es">
      <main className="flex min-h-svh flex-col items-center justify-center bg-paper px-5 text-center">
        <h1 className="text-balance font-display text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
          Esta página no existe.
        </h1>
        <p className="mt-4 max-w-[520px] text-pretty text-[19px] leading-[1.45] text-ink-2">
          Puede que el enlace esté mal escrito o que la haya movido.
        </p>
        <p lang="en" className="mt-1 text-[17px] text-ink-2">
          This page doesn&apos;t exist.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <PillButton href="/">Ir al inicio</PillButton>
          <PillButton href="/en" variant="outline">
            <span lang="en">Go to the English site</span>
          </PillButton>
        </div>
      </main>
    </Document>
  );
}
