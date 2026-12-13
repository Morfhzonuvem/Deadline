"use client";
import Link from "next/link";
import { useState } from "react";
import { NOTAS_COLEGAS, TAREFAS, corDisciplina, nomeDisciplina } from "@/lib/exemplo";
import { SeloStatus } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";
import { Icon } from "@/components/Icon";
import { ADESIVOS, adesivoUrl } from "@/lib/ilustracoes";


export function Aula({ id }: { id: number }) {
  const d = nomeDisciplina(id);
  const c = corDisciplina(id);
  const avisar = useAviso();
  const doDisc = TAREFAS.filter((t) => t.disciplina === id);
  const [texto, setTexto] = useState("");
  const [salvo, setSalvo] = useState(false);
  const [gaveta, setGaveta] = useState(false);
  const [reacoes, setReacoes] = useState<Record<number, string>>({});
  return (
    <>
      <Link href="/aulas" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Aulas</Link>
      <div style={{ height: 8, borderRadius: 4, background: c.fundo, maxWidth: 160, marginBottom: 12 }} />
      <h1 className="t-h1" style={{ margin: 0 }}>{d.nome}</h1>
      <p className="t-pequeno" style={{ margin: "4px 0 20px", color: "var(--color-text-secondary)" }}>Prof. Nome · Sala 000</p>

      <section style={{ marginBottom: 24 }}>
        <h2 className="t-h3" style={{ margin: "0 0 12px" }}>Trabalhos desta disciplina</h2>
        {doDisc.length === 0 ? <p className="t-pequeno" style={{ color: "var(--color-text-secondary)", margin: 0 }}>Nenhum trabalho por enquanto.</p> : (
          <div className="tres">{doDisc.map((t) => (
            <Link key={t.id} href={`/trabalhos/${t.id}`} className="card toque" style={{ display: "grid", gap: 8 }}><span className="t-corpo-semi">{t.titulo}</span><span style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><SeloStatus status={t.status} /><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{t.prazo}</span></span></Link>
          ))}</div>
        )}
      </section>
      <div className="duas" style={{ alignItems: "start" }}>
        <section className="card" style={{ display: "grid", gap: 12 }}>
          <h2 className="t-h3" style={{ margin: 0 }}>Minha anotação</h2>
          <label className="campo"><span className="t-pequeno" style={{ position: "absolute", left: -9999 }}>Anotação</span>
            <textarea value={texto} onChange={(e) => { setTexto(e.target.value); setSalvo(false); }} placeholder="Escreva o que foi dito na aula. Links e listas são bem-vindos." />
          </label>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <button className="botao sec" type="button">Adicionar foto (até 3)</button>
            <button className="botao" type="button" onClick={() => { setSalvo(true); avisar("Anotação salva"); }} disabled={!texto}>Salvar</button>
            {salvo && <span className="t-pequeno-semi" role="status">Anotação salva</span>}
          </div>
        </section>

        <section style={{ display: "grid", gap: 12 }}>
          <h2 className="t-h3" style={{ margin: 0 }}>Anotações dos colegas</h2>
          {NOTAS_COLEGAS.map((n, i) => (
            <article key={n.quem} className="card" style={{ display: "grid", gap: 8 }}>
              <p className="t-pequeno-semi" style={{ margin: 0 }}>{n.quem}</p>
              <p className="t-corpo" style={{ margin: 0 }}>{n.texto}</p>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {reacoes[i] && <span className="chip reacao-pop">{ADESIVOS.find((x) => x.id === reacoes[i])?.nome} · {n.reacoes + 1}</span>}
                {!reacoes[i] && n.reacoes > 0 && <span className="chip">{n.reacoes} reações</span>}
                <button className="chip toque" style={{ border: 0, cursor: "pointer" }} onClick={() => setGaveta(gaveta === false ? true : false)} aria-label="Reagir com adesivo">+</button>
              </div>
              {gaveta && (
                <div role="group" aria-label="Adesivos" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
                  {ADESIVOS.map((a) => (
                    <button key={a.id} className="toque" aria-label={a.nome} title={a.nome} onClick={() => { setReacoes((r) => ({ ...r, [i]: a.id })); setGaveta(false); }}
                      style={{ aspectRatio: "1", borderRadius: 12, border: "1px solid var(--color-border-default)", background: "var(--color-bg-subtle)", padding: 4 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={adesivoUrl(a)} alt="" width={256} height={256} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </button>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
