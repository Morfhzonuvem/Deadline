"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";

const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
type Item = { id: number; texto: string; feito: boolean };
let n = 10;

export default function Planejador() {
  const avisar = useAviso();
  const [plano, setPlano] = useState<Record<string, Item[]>>({ Segunda: [{ id: 1, texto: "Ler texto de Legislação", feito: true }], Quarta: [{ id: 2, texto: "Moodboard da embalagem", feito: false }], Quinta: [{ id: 3, texto: "Roteiro da animação", feito: false }] });
  const [novo, setNovo] = useState<Record<string, string>>({});
  const add = (d: string) => { const t = (novo[d] ?? "").trim(); if (!t) return; setPlano((p) => ({ ...p, [d]: [...(p[d] ?? []), { id: n++, texto: t, feito: false }] })); setNovo((x) => ({ ...x, [d]: "" })); avisar("Item adicionado"); };
  const alt = (d: string, id: number) => setPlano((p) => ({ ...p, [d]: p[d].map((i) => (i.id === id ? { ...i, feito: !i.feito } : i)) }));
  return (
    <>
      <Link href="/ferramentas" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Ferramentas</Link>
      <Titulo sub="Planejamento só seu, por dia da semana">Planejador semanal</Titulo>
      <div className="tres">
        {DIAS.map((d) => (
          <section key={d} className="card" style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <h2 className="t-h3" style={{ margin: 0 }}>{d}</h2>
            {(plano[d] ?? []).map((i) => (
              <label key={i.id} style={{ display: "flex", gap: 10, alignItems: "center", textDecoration: i.feito ? "line-through" : "none", color: i.feito ? "var(--color-text-secondary)" : undefined }}>
                <input type="checkbox" checked={i.feito} onChange={() => alt(d, i.id)} style={{ width: 20, height: 20 }} /><span className="t-pequeno">{i.texto}</span>
              </label>
            ))}
            <div style={{ display: "flex", gap: 6 }}>
              <input aria-label={`Novo item em ${d}`} value={novo[d] ?? ""} onChange={(e) => setNovo((x) => ({ ...x, [d]: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && add(d)} placeholder="Novo item" style={{ flex: 1, minWidth: 0, minHeight: 40, padding: "0 10px", borderRadius: 10, border: "1.5px solid var(--color-border-default)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)", font: "400 14px var(--font-text)" }} />
              <button className="botao" aria-label={`Adicionar em ${d}`} style={{ minHeight: 40, padding: "0 12px" }} onClick={() => add(d)}><Icon nome="adicionar" tamanho={16} /></button>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
