"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { EstadoVazio, Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";

type Nota = { id: number; titulo: string; texto: string };
let n = 10;

export default function Caderno() {
  const avisar = useAviso();
  const [notas, setNotas] = useState<Nota[]>([{ id: 1, titulo: "Ideias para o portfólio", texto: "Mostrar o processo, não só a arte final." }]);
  const [sel, setSel] = useState<number | null>(1);
  const atual = notas.find((x) => x.id === sel);
  const nova = () => { const id = n++; setNotas((l) => [{ id, titulo: "Nota sem título", texto: "" }, ...l]); setSel(id); };
  const edit = (p: Partial<Nota>) => setNotas((l) => l.map((x) => (x.id === sel ? { ...x, ...p } : x)));
  const apagar = () => { setNotas((l) => l.filter((x) => x.id !== sel)); setSel(null); avisar("Nota apagada"); };
  return (
    <>
      <Link href="/ferramentas" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Ferramentas</Link>
      <Titulo sub="Notas livres, só suas">Caderno digital</Titulo>
      <div className="duas" style={{ alignItems: "start" }}>
        <section style={{ display: "grid", gap: 8 }}>
          <button className="botao" onClick={nova}><Icon nome="adicionar" tamanho={18} /> Nova nota</button>
          {notas.length === 0 && <EstadoVazio titulo="Caderno vazio" texto="Crie sua primeira nota." />}
          {notas.map((x) => (
            <button key={x.id} onClick={() => setSel(x.id)} className="card toque" aria-pressed={sel === x.id} style={{ textAlign: "left", borderColor: sel === x.id ? "var(--color-border-strong)" : undefined, borderWidth: sel === x.id ? 2 : 1 }}>
              <span className="t-corpo-semi" style={{ display: "block" }}>{x.titulo}</span><span className="t-pequeno" style={{ color: "var(--color-text-secondary)" }}>{x.texto.slice(0, 60) || "Sem texto"}</span>
            </button>
          ))}
        </section>
        <section className="card" style={{ display: "grid", gap: 12 }}>
          {atual ? (<>
            <label className="campo"><span>Título</span><input value={atual.titulo} onChange={(e) => edit({ titulo: e.target.value })} /></label>
            <label className="campo"><span>Texto</span><textarea value={atual.texto} onChange={(e) => edit({ texto: e.target.value })} style={{ minHeight: 220 }} /></label>
            <button className="botao sec" onClick={apagar} style={{ width: "fit-content" }}>Apagar nota</button>
          </>) : <EstadoVazio titulo="Nenhuma nota aberta" texto="Escolha uma nota na lista ou crie uma nova." />}
        </section>
      </div>
    </>
  );
}
