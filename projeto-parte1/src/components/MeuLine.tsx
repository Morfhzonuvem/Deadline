"use client";
import { useEffect, useState } from "react";
import { LINE_PADRAO, Line, lerLine, type EstadoLine } from "./Line";

/* Mostra o line do usuário e acompanha mudanças feitas no editor. */
export function MeuLine({ tamanho = 40, fundo = true }: { tamanho?: number; fundo?: boolean }) {
  const [e, setE] = useState<EstadoLine>(LINE_PADRAO);
  useEffect(() => { const ler = () => setE(lerLine()); ler(); window.addEventListener("line-mudou", ler); return () => window.removeEventListener("line-mudou", ler); }, []);
  return (
    <span style={{ width: tamanho, height: tamanho, borderRadius: 999, background: fundo ? "var(--color-bg-surface)" : "transparent", display: "grid", placeItems: "center", flex: "none", overflow: "hidden" }}>
      <Line {...e} tamanho={Math.round(tamanho * 0.78)} />
    </span>
  );
}
