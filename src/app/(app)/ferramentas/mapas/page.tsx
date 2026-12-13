"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";

type No = { id: number; texto: string; filhos: No[] };
let proximo = 100;
const inicial: No = { id: 1, texto: "Moodboard da embalagem", filhos: [
  { id: 2, texto: "Referências", filhos: [{ id: 5, texto: "Rótulos antigos", filhos: [] }] },
  { id: 3, texto: "Paleta", filhos: [] },
  { id: 4, texto: "Materiais", filhos: [] },
] };

const mapear = (n: No, id: number, f: (x: No) => No): No => (n.id === id ? f(n) : { ...n, filhos: n.filhos.map((c) => mapear(c, id, f)) });
const remover = (n: No, id: number): No => ({ ...n, filhos: n.filhos.filter((c) => c.id !== id).map((c) => remover(c, id)) });

function Ramo({ n, nivel, sel, aoSel }: { n: No; nivel: number; sel: number; aoSel: (id: number) => void }) {
  return (
    <li style={{ listStyle: "none" }}>
      <button onClick={() => aoSel(n.id)} className="toque" aria-pressed={sel === n.id}
        style={{ padding: "8px 14px", borderRadius: 14, border: sel === n.id ? "2.5px solid var(--color-border-strong)" : "1.5px solid var(--color-border-default)", background: nivel === 0 ? "var(--color-accent-fill)" : "var(--color-bg-surface)", color: nivel === 0 ? "var(--color-text-on-accent)" : "var(--color-text-primary)", font: `${nivel === 0 ? 700 : 600} 15px var(--font-text)` }}>{n.texto}</button>
      {n.filhos.length > 0 && (
        <ul style={{ margin: "8px 0 0 18px", padding: "0 0 0 16px", borderLeft: "2px solid var(--color-border-default)", display: "grid", gap: 8 }}>
          {n.filhos.map((c) => <Ramo key={c.id} n={c} nivel={nivel + 1} sel={sel} aoSel={aoSel} />)}
        </ul>
      )}
    </li>
  );
}

export default function Mapas() {
  const [raiz, setRaiz] = useState(inicial);
  const [sel, setSel] = useState(1);
  const [texto, setTexto] = useState("");
  const avisar = useAviso();
  const add = () => { if (!texto.trim()) return; setRaiz((r) => mapear(r, sel, (n) => ({ ...n, filhos: [...n.filhos, { id: proximo++, texto: texto.trim(), filhos: [] }] }))); setTexto(""); avisar("Ramo adicionado"); };
  const del = () => { if (sel === 1) { avisar("O tema central não pode ser removido"); return; } setRaiz((r) => remover(r, sel)); setSel(1); avisar("Ramo removido"); };
  return (
    <>
      <Link href="/ferramentas" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Ferramentas</Link>
      <Titulo sub="Toque em um ramo para escolher onde adicionar">Mapas mentais</Titulo>
      <div className="duas" style={{ alignItems: "start" }}>
        <section className="card" style={{ overflow: "auto" }}><ul style={{ margin: 0, padding: 0 }}><Ramo n={raiz} nivel={0} sel={sel} aoSel={setSel} /></ul></section>
        <section className="card" style={{ display: "grid", gap: 12 }}>
          <h2 className="t-h3" style={{ margin: 0 }}>Editar ramo</h2>
          <label className="campo"><span>Novo ramo dentro do selecionado</span><input value={texto} onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="Ex.: Tipografia" /></label>
          <div style={{ display: "flex", gap: 8 }}><button className="botao" onClick={add}><Icon nome="adicionar" tamanho={18} /> Adicionar</button><button className="botao sec" onClick={del}>Remover ramo</button></div>
        </section>
      </div>
    </>
  );
}
