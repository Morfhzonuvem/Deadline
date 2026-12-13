"use client";
import { useEffect, useState } from "react";
import { CORES_LINE, EstadoLine, FORMAS, NOME_FORMA, HUMORES, LINE_PADRAO, Line, lerLine, salvarLine } from "./Line";

/* Editor igual ao exemplo: personagem grande, estados de expressão, grade de formas e fileira de cores. */
export function EditorLine({ aoMudar }: { aoMudar?: (e: EstadoLine) => void }) {
  const [e, setE] = useState<EstadoLine>(LINE_PADRAO);
  useEffect(() => { setE(lerLine()); }, []);
  const mudar = (p: Partial<EstadoLine>) => { const n = { ...e, ...p }; setE(n); salvarLine(n); aoMudar?.(n); };
  return (
    <div style={{ display: "grid", gap: 16, justifyItems: "center" }}>
      <Line {...e} tamanho={140} animado />
      <div role="radiogroup" aria-label="Expressão" style={{ display: "flex", gap: 6 }}>
        {HUMORES.map((h) => (
          <button key={h} role="radio" aria-checked={e.humor === h} onClick={() => mudar({ humor: h })} className="toque"
            style={{ padding: "6px 14px", borderRadius: 999, border: e.humor === h ? "1.5px solid var(--color-border-strong)" : "1.5px solid transparent", background: e.humor === h ? "var(--color-bg-subtle)" : "transparent", font: "600 13px var(--font-text)", textTransform: "capitalize" }}>{h}</button>
        ))}
      </div>
      <div role="radiogroup" aria-label="Personagem" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, width: "100%", maxWidth: 360 }}>
        {FORMAS.map((f) => (
          <button key={f} role="radio" aria-checked={e.forma === f} aria-label={NOME_FORMA[f]} title={NOME_FORMA[f]} onClick={() => mudar({ forma: f })} className="toque"
            style={{ aspectRatio: "1", borderRadius: 16, border: e.forma === f ? "2px solid var(--color-border-strong)" : "1px solid var(--color-border-default)", background: "var(--color-bg-surface)", display: "grid", placeItems: "center", padding: 6 }}>
            <Line forma={f} cor={e.cor} humor="parado" tamanho={52} />
          </button>
        ))}
      </div>
      <div role="radiogroup" aria-label="Cor" style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", maxWidth: 360 }}>
        {CORES_LINE.map((c) => (
          <button key={c} role="radio" aria-checked={e.cor === c} aria-label={`Cor ${c}`} onClick={() => mudar({ cor: c })} className="toque"
            style={{ width: 28, height: 28, borderRadius: 99, background: c, border: "1px solid var(--color-border-default)", outline: e.cor === c ? "3px solid var(--color-border-strong)" : "none", outlineOffset: 2 }} />
        ))}
      </div>
    </div>
  );
}
