"use client";
import { useId } from "react";

/* Peças compartilhadas pelas telas de formulário do admin (D109). */
export function Campo({ rotulo, dica, children }: { rotulo: string; dica?: string; children: (id: string) => React.ReactNode }) {
  const id = useId();
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <label htmlFor={id} className="t-pequeno-semi">{rotulo}</label>
      {children(id)}
      {dica && <span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{dica}</span>}
    </div>
  );
}
export const estiloInput = { height: 48, padding: "0 14px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border-default)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)", font: "400 16px var(--font-text)", width: "100%", minWidth: 0 } as const;

export function Painel({ titulo, children, onFechar }: { titulo: string; children: React.ReactNode; onFechar: () => void }) {
  return (
    <form className="card" onSubmit={(e) => e.preventDefault()} aria-label={titulo} style={{ display: "grid", gap: 14, padding: 20, borderColor: "var(--color-border-strong)", borderWidth: 2 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <h2 className="t-h3" style={{ margin: 0 }}>{titulo}</h2>
        <button type="button" className="botao sec toque" style={{ minHeight: 40, padding: "0 14px" }} onClick={onFechar}>Cancelar</button>
      </div>
      {children}
    </form>
  );
}
