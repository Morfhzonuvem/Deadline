"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useState } from "react";
import { DISCIPLINAS } from "@/lib/exemplo";
import { Icon } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";

function Formulario() {
  const rota = useRouter();
  const tipoInicial = useSearchParams().get("tipo") === "tarefa" ? "tarefa" : "trabalho";
  const avisar = useAviso();
  const [prazo, setPrazo] = useState("");
  const passado = prazo !== "" && new Date(prazo + "T23:59:59") < new Date();
  const [tipo, setTipo] = useState<"trabalho" | "tarefa">(tipoInicial);
  const [pessoal, setPessoal] = useState(false);
  const [titulo, setTitulo] = useState("");
  return (
    <>
      <Link href="/trabalhos" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Trabalhos</Link>
      <Titulo>Novo item</Titulo>
      <form onSubmit={(e) => { e.preventDefault(); avisar(tipo === "trabalho" ? "Trabalho criado" : "Tarefa criada"); rota.push("/trabalhos"); }} style={{ display: "grid", gap: 16, maxWidth: 560 }}>
        <div role="tablist" style={{ display: "inline-flex", padding: 4, borderRadius: 999, background: "var(--color-bg-subtle)", width: "fit-content" }}>
          {(["trabalho", "tarefa"] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tipo === t} onClick={() => setTipo(t)} className="toque"
              style={{ border: 0, padding: "8px 20px", borderRadius: 999, font: "600 14px var(--font-text)", background: tipo === t ? "var(--color-accent-fill)" : "transparent", color: tipo === t ? "var(--color-text-on-accent)" : "var(--color-text-primary)" }}>{t === "trabalho" ? "Trabalho em grupo" : "Tarefa"}</button>
          ))}
        </div>
        <label className="campo"><span>Título</span><input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: Moodboard da embalagem" required /></label>
        <label className="campo"><span>Disciplina</span><select>{DISCIPLINAS.map((d) => <option key={d.id}>{d.nome}</option>)}</select></label>
        <label className="campo"><span>Prazo</span><input type="date" value={prazo} onChange={(e) => setPrazo(e.target.value)} />{passado && <small role="alert" className="t-pequeno" style={{ color: "var(--color-text-danger)" }}>Essa data já passou. Dá para salvar assim mesmo.</small>}</label>
        <label className="campo"><span>Prioridade</span><select defaultValue="Média"><option>Baixa</option><option>Média</option><option>Alta</option></select></label>
        {tipo === "tarefa" && (
          <label style={{ display: "flex", gap: 10, alignItems: "center", font: "600 14px var(--font-text)" }}>
            <input type="checkbox" checked={pessoal} onChange={(e) => setPessoal(e.target.checked)} style={{ width: 22, height: 22 }} /> Tarefa pessoal (só você vê)
          </label>
        )}
        {tipo === "trabalho" && <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>As funções e os responsáveis são definidos na próxima tela.</p>}
        <div style={{ display: "flex", gap: 8 }}>
          <button className="botao" type="submit">Criar</button>
          <Link href="/trabalhos" className="botao sec">Cancelar</Link>
        </div>
      </form>
    </>
  );
}

export default function Novo() { return <Suspense><Formulario /></Suspense>; }
