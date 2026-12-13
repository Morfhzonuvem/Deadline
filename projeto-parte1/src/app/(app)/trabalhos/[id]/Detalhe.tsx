"use client";
import Link from "next/link";
import { useState } from "react";
import { ARQUIVOS, ATIVIDADE, COMENTARIOS_INICIAIS, FUNCOES, TAREFAS } from "@/lib/exemplo";
import { ChipDisciplina, SeloStatus } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";
import { Icon } from "@/components/Icon";

/* Página de Projeto (D104): progresso, linha do tempo, funções com comentários e arquivos, histórico de atividade. */
export function Detalhe({ id }: { id: number }) {
  const t = TAREFAS.find((x) => x.id === id)!;
  const avisar = useAviso();
  const [aberta, setAberta] = useState<string | null>(FUNCOES[1].nome);
  const [coment, setComent] = useState(COMENTARIOS_INICIAIS);
  const [texto, setTexto] = useState("");
  const entregues = FUNCOES.filter((f) => f.status === "entregue").length;
  const pct = Math.round((entregues / FUNCOES.length) * 100);
  const enviar = (fn: string) => {
    if (!texto.trim()) return;
    setComent((c) => ({ ...c, [fn]: [...(c[fn] ?? []), { quem: "Ana", texto: texto.trim() }] }));
    setTexto(""); avisar("Comentário enviado");
  };
  return (
    <>
      <Link href="/trabalhos" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Trabalhos</Link>
      <h1 className="t-h1" style={{ margin: "0 0 12px" }}>{t.titulo}</h1>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginBottom: 16 }}>
        <ChipDisciplina id={t.disciplina} /><SeloStatus status={t.status} />
        <span className="t-pequeno" style={{ display: "inline-flex", gap: 4, alignItems: "center" }}><Icon nome="prazo" tamanho={16} />{t.prazo}</span>
        <span className="t-pequeno" style={{ color: "var(--color-text-secondary)" }}>Prioridade {t.prioridade.toLowerCase()}</span>
      </div>
      {!t.grupo ? <p className="t-corpo" style={{ color: "var(--color-text-secondary)" }}>Tarefa individual. Marque como feita pela lista de trabalhos.</p> : (
        <>
          <section className="card" style={{ marginBottom: 24, display: "grid", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span className="t-corpo-semi">Progresso do trabalho</span><span className="t-corpo-semi">{pct}%</span></div>
            <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso" style={{ height: 12, borderRadius: 99, background: "var(--color-bg-subtle)", overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: "var(--color-accent-fill)", transition: "width 250ms" }} />
            </div>
            <span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{entregues} de {FUNCOES.length} funções entregues</span>
          </section>
          <div className="duas" style={{ alignItems: "start" }}>
            <section style={{ display: "grid", gap: 10 }}>
              <h2 className="t-h3" style={{ margin: 0 }}>Funções</h2>
              {FUNCOES.map((f) => {
                const abre = aberta === f.nome;
                return (
                  <article key={f.nome} className="card" style={{ display: "grid", gap: 10 }}>
                    <button onClick={() => setAberta(abre ? null : f.nome)} aria-expanded={abre} style={{ display: "flex", gap: 12, alignItems: "center", background: "none", border: 0, padding: 0, textAlign: "left", width: "100%" }}>
                      <span style={{ flex: 1 }}><span className="t-corpo-semi" style={{ display: "block" }}>{f.nome}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>Prazo {f.prazo}</span></span>
                      <span style={{ display: "inline-flex" }}>{f.pessoas.map((p) => <i key={p} className="t-legenda" style={{ fontStyle: "normal", width: 28, height: 28, borderRadius: 99, background: "var(--color-bg-subtle)", border: "2px solid var(--color-bg-surface)", display: "grid", placeItems: "center", marginLeft: -6, fontWeight: 600 }}>{p}</i>)}</span>
                      <SeloStatus status={f.status} />
                    </button>
                    {abre && (
                      <div style={{ display: "grid", gap: 10, borderTop: "1px solid var(--color-border-default)", paddingTop: 10 }}>
                        <div style={{ display: "grid", gap: 6 }}>
                          <span className="t-pequeno-semi">Arquivos e links</span>
                          {(ARQUIVOS[f.nome] ?? []).map((a) => <a key={a.nome} href="#" className="chip toque" style={{ width: "fit-content" }}><Icon nome="pasta" tamanho={14} /> {a.nome}</a>)}
                          <button className="botao sec" style={{ minHeight: 36, width: "fit-content", font: "600 13px var(--font-text)" }} onClick={() => avisar("Link adicionado")}><Icon nome="adicionar" tamanho={14} /> Adicionar link</button>
                        </div>
                        <div style={{ display: "grid", gap: 6 }}>
                          <span className="t-pequeno-semi">Comentários</span>
                          {(coment[f.nome] ?? []).length === 0 && <span className="t-pequeno" style={{ color: "var(--color-text-secondary)" }}>Nenhum comentário ainda.</span>}
                          {(coment[f.nome] ?? []).map((c, i) => <p key={i} className="t-pequeno" style={{ margin: 0, background: "var(--color-bg-subtle)", padding: "8px 12px", borderRadius: 12 }}><b>{c.quem}:</b> {c.texto}</p>)}
                          <div style={{ display: "flex", gap: 8 }}>
                            <input aria-label="Novo comentário" value={texto} onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => e.key === "Enter" && enviar(f.nome)} placeholder="Escreva um comentário" style={{ flex: 1, minHeight: 44, padding: "0 12px", borderRadius: 12, border: "1.5px solid var(--color-border-strong)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)", font: "400 15px var(--font-text)" }} />
                            <button className="botao" style={{ minHeight: 44 }} onClick={() => enviar(f.nome)}>Enviar</button>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
              <button className="botao sec" type="button" onClick={() => avisar("Função adicionada")}><Icon nome="adicionar" tamanho={18} /> Adicionar função</button>
            </section>
            <div style={{ display: "grid", gap: 24 }}>
              <section>
                <h2 className="t-h3" style={{ margin: "0 0 12px" }}>Linha do tempo</h2>
                <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 0, borderLeft: "2px solid var(--color-border-default)", marginLeft: 8 }}>
                  {[...FUNCOES, { nome: "Entrega final", pessoas: [], prazo: t.prazo, status: t.status }].map((f) => (
                    <li key={f.nome} style={{ position: "relative", padding: "0 0 16px 20px" }}>
                      <span style={{ position: "absolute", left: -7, top: 4, width: 12, height: 12, borderRadius: 99, background: f.status === "entregue" ? "var(--color-accent-fill)" : "var(--color-bg-surface)", border: "2px solid var(--color-border-strong)" }} />
                      <span className="t-pequeno-semi" style={{ display: "block" }}>{f.nome}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{f.prazo}</span>
                    </li>
                  ))}
                </ol>
              </section>
              <section>
                <h2 className="t-h3" style={{ margin: "0 0 12px" }}>Atividade</h2>
                <div style={{ display: "grid", gap: 8 }}>{ATIVIDADE.map((a, i) => <p key={i} className="t-pequeno" style={{ margin: 0 }}><b>{a.quem}</b> {a.acao}<span className="t-legenda" style={{ display: "block", color: "var(--color-text-secondary)" }}>{a.quando}</span></p>)}</div>
              </section>
            </div>
          </div>
        </>
      )}
    </>
  );
}
