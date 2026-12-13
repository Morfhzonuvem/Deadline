"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TAREFAS, ROTULO_STATUS, type Status } from "@/lib/exemplo";
import { ChipDisciplina, EstadoVazio, SeloStatus, Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";
import { Icon } from "@/components/Icon";

const FILTROS: ("todas" | Status)[] = ["todas", "a-fazer", "em-producao", "entregue", "atrasada"];
const CHAVE = "deadline-trabalhos";

export default function Trabalhos() {
  const rota = useRouter();
  const avisar = useAviso();
  const [aba, setAba] = useState<"trabalhos" | "tarefas">("trabalhos");
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("todas");
  const [feitas, setFeitas] = useState<Record<number, boolean>>({});

  // lembra a última escolha (Nielsen 7) e atalho N para novo item
  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(CHAVE) || "{}"); if (v.aba) setAba(v.aba); if (v.filtro) setFiltro(v.filtro); } catch {}
    const tecla = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if (e.key.toLowerCase() === "n" && !e.metaKey && !e.ctrlKey && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) rota.push("/trabalhos/novo"); };
    window.addEventListener("keydown", tecla); return () => window.removeEventListener("keydown", tecla);
  }, [rota]);
  useEffect(() => { try { localStorage.setItem(CHAVE, JSON.stringify({ aba, filtro })); } catch {} }, [aba, filtro]);

  const lista = TAREFAS.filter((t) => (aba === "trabalhos" ? t.grupo : !t.grupo) && (filtro === "todas" || t.status === filtro));
  const alternar = (id: number, feito: boolean) => {
    setFeitas((m) => ({ ...m, [id]: !feito }));
    avisar(!feito ? "Marcada como feita" : "Marcação removida", () => setFeitas((m) => ({ ...m, [id]: feito })));
  };
  return (
    <>
      <Titulo sub="Dica: aperte N para criar um item novo">Trabalhos</Titulo>
      <div role="tablist" style={{ display: "inline-flex", padding: 4, borderRadius: 999, background: "var(--color-bg-subtle)", marginBottom: 16 }}>
        {(["trabalhos", "tarefas"] as const).map((a) => (
          <button key={a} role="tab" aria-selected={aba === a} onClick={() => setAba(a)} className="toque"
            style={{ border: 0, padding: "8px 20px", borderRadius: 999, font: "600 14px var(--font-text)", background: aba === a ? "var(--color-accent-fill)" : "transparent", color: aba === a ? "var(--color-text-on-accent)" : "var(--color-text-primary)" }}>
            {a === "trabalhos" ? "Trabalhos" : "Tarefas"}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {FILTROS.map((f) => (
          <button key={f} onClick={() => setFiltro(f)} className="toque" aria-pressed={filtro === f}
            style={{ padding: "7px 14px", borderRadius: 999, font: "600 14px var(--font-text)", border: filtro === f ? 0 : "1px solid var(--color-border-default)", background: filtro === f ? "var(--color-accent-fill)" : "var(--color-bg-surface)", color: filtro === f ? "var(--color-text-on-accent)" : "var(--color-text-primary)" }}>
            {f === "todas" ? "Todas" : ROTULO_STATUS[f]}
          </button>
        ))}
      </div>
      {lista.length === 0 && <EstadoVazio titulo="Nada por aqui" texto="Nenhum item com esse filtro. Toque em + para criar um novo." />}
      <div className="duas">
        {lista.map((t) => {
          const feito = feitas[t.id] ?? t.status === "entregue";
          return (
            <article key={t.id} className={`card ${feito ? "feito" : ""}`} style={{ display: "grid", gap: 10, alignContent: "start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button aria-label={feito ? "Desmarcar" : "Marcar como feita"} onClick={() => alternar(t.id, feito)} className="toque check"
                  style={{ width: 28, height: 28, borderRadius: 99, border: "2px solid var(--color-border-strong)", background: feito ? "var(--color-accent-fill)" : "transparent", color: "var(--color-text-on-accent)", display: "grid", placeItems: "center", padding: 0, flex: "none" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12.5L9.5 17L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <Link href={`/trabalhos/${t.id}`} className="t-corpo-semi titulo-risca" style={{ flex: 1 }}>{t.titulo}</Link>
                <SeloStatus status={feito && t.status !== "atrasada" ? "entregue" : t.status} />
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                <ChipDisciplina id={t.disciplina} />
                <span className="t-legenda" style={{ display: "inline-flex", gap: 4, alignItems: "center", color: "var(--color-text-secondary)" }}><Icon nome="prazo" tamanho={14} />{t.prazo}</span>
                <span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>Prioridade {t.prioridade.toLowerCase()}</span>
                <span className="t-legenda" style={{ marginLeft: "auto", display: "inline-flex" }}>{t.pessoas.map((p) => <i key={p} style={{ fontStyle: "normal", width: 26, height: 26, borderRadius: 99, background: "var(--color-bg-subtle)", border: "2px solid var(--color-bg-surface)", display: "grid", placeItems: "center", marginLeft: -6, fontWeight: 600 }}>{p}</i>)}</span>
              </div>
            </article>
          );
        })}
      </div>
      <Link href={`/trabalhos/novo?tipo=${aba === "trabalhos" ? "trabalho" : "tarefa"}`} className="botao toque barra-adicionar"><Icon nome="adicionar" tamanho={20} /> {aba === "trabalhos" ? "Adicionar trabalho" : "Adicionar tarefa"}</Link>
    </>
  );
}
