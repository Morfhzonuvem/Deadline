"use client";
import { useState } from "react";
import { AULAS_POR_DIA, SEMANA, TAREFAS, corDisciplina, nomeDisciplina } from "@/lib/exemplo";
import { FERIADOS_2027, MESES, ROTULO_CURTO, ROTULO_TIPO, INICIO_SEMESTRE, FIM_SEMESTRE, chave, ehSemAula, feriadoDe, periodoCurto } from "@/lib/calendario";
import { EstadoVazio, Titulo } from "@/components/Pecas";
import { Icon } from "@/components/Icon";
import { FaixaCena } from "@/components/Cena";

const EXT = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];

function Semana() {
  const [dia, setDia] = useState(9);
  const idx = SEMANA.findIndex((d) => d.dia === dia);
  const aulas = AULAS_POR_DIA[dia] ?? [];
  const entregas = TAREFAS.filter((t) => t.status !== "entregue").slice(0, 3);
  return (
    <>
      <div role="tablist" aria-label="Dias da semana" style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginBottom: 24, maxWidth: 720 }}>
        {SEMANA.map((d) => {
          const sel = d.dia === dia;
          return (
            <button key={d.dia} role="tab" aria-selected={sel} onClick={() => setDia(d.dia)} className="toque"
              style={{ display: "grid", justifyItems: "center", gap: 2, padding: "8px 0", borderRadius: 16, border: sel ? 0 : "1px solid var(--color-border-default)", background: sel ? "var(--color-accent-fill)" : "var(--color-bg-surface)", color: sel ? "var(--color-text-on-accent)" : "var(--color-text-primary)" }}>
              <span className="t-legenda" style={{ color: sel ? "inherit" : "var(--color-text-secondary)" }}>{d.sigla}</span>
              <span className="t-h3">{d.dia}</span>
              <span style={{ height: 6, display: "flex", gap: 3 }}>{d.entrega && <i style={{ width: 6, height: 6, borderRadius: 99, background: "var(--color-danger-fill)" }} />}</span>
            </button>
          );
        })}
      </div>
      <div className="duas">
        <section>
          <h2 className="t-h3" style={{ margin: "0 0 12px" }}>{EXT[idx][0].toUpperCase() + EXT[idx].slice(1)}, {dia} de dezembro</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {aulas.length === 0 && <EstadoVazio titulo="Sem aula" texto="Dia livre. Aproveite para adiantar uma entrega." />}
            {aulas.map((a) => (
              <div key={a.inicio} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 12, alignItems: "start" }}>
                <div><p className="t-corpo-semi" style={{ margin: 0 }}>{a.inicio}</p><p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>{a.fim}</p></div>
                <article className="card toque" style={{ display: "flex", gap: 14 }}>
                  <span style={{ width: 5, alignSelf: "stretch", borderRadius: 3, background: corDisciplina(a.disciplina).fundo }} />
                  <div>
                    <p className="t-corpo-semi" style={{ margin: 0 }}>{nomeDisciplina(a.disciplina).nome}</p>
                    <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)", display: "flex", gap: 6, alignItems: "center" }}><Icon nome="sala" tamanho={14} />{a.sala} · {a.professor}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="t-h3" style={{ margin: "0 0 12px" }}>Entregas próximas</h2>
          <div style={{ display: "grid", gap: 8 }}>
            {entregas.map((t) => (
              <a key={t.id} href={`/trabalhos/${t.id}`} className="card toque" style={{ display: "flex", alignItems: "center", gap: 12, padding: 12 }}>
                <Icon nome={t.status} />
                <span className="t-corpo-semi" style={{ flex: 1 }}>{t.titulo}</span>
                <span className="t-legenda" style={{ background: corDisciplina(t.disciplina).fundo, color: corDisciplina(t.disciplina).texto, padding: "3px 8px", borderRadius: 6 }}>{t.prazo}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

/* Calendário de 2027 com feriados nacionais. Aula em feriado vira "sem aula" (D45). Dia útil comum tem aula. */
function Mes() {
  const [mes, setMes] = useState(0);
  const ano = 2027;
  const primeiro = new Date(ano, mes, 1).getDay();
  const dias = new Date(ano, mes + 1, 0).getDate();
  const celulas = [...Array(primeiro).fill(0), ...Array.from({ length: dias }, (_, i) => i + 1)];
  const doMes = FERIADOS_2027.filter((f) => Number(f.data.slice(5, 7)) === mes + 1 || (f.ate && Number(f.ate.slice(5, 7)) === mes + 1));
  return (
    <div className="duas" style={{ alignItems: "start" }}>
      <section>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <button className="botao sec" onClick={() => setMes((m) => Math.max(0, m - 1))} disabled={mes === 0} aria-label="Mês anterior" style={{ minHeight: 44, padding: "0 12px" }}><Icon nome="voltar" tamanho={18} /></button>
          <h2 className="t-h3" style={{ margin: 0 }}>{MESES[mes]} de {ano}</h2>
          <button className="botao sec" onClick={() => setMes((m) => Math.min(11, m + 1))} disabled={mes === 11} aria-label="Próximo mês" style={{ minHeight: 44, padding: "0 12px" }}><Icon nome="seta-direita" tamanho={18} /></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
          {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((d) => <span key={d} className="t-legenda" style={{ textAlign: "center", color: "var(--color-text-secondary)" }}>{d}</span>)}
          {celulas.map((d, i) => {
            if (!d) return <span key={i} />;
            const f = feriadoDe(chave(ano, mes, d));
            const util = new Date(ano, mes, d).getDay() % 6 !== 0 && chave(ano, mes, d) >= INICIO_SEMESTRE && chave(ano, mes, d) <= FIM_SEMESTRE;
            return (
              <div key={i} className="card" title={f?.nome} style={{ padding: 6, minHeight: 64, display: "grid", alignContent: "space-between", borderRadius: 12, background: f ? "var(--color-bg-subtle)" : undefined, borderColor: f && ehSemAula(f) ? "var(--color-danger-fill)" : undefined }}>
                <span className="t-pequeno-semi">{d}</span>
                {f ? <span className="t-legenda" style={{ color: ehSemAula(f) ? "var(--color-text-danger)" : "var(--color-text-primary)", fontWeight: 600, lineHeight: "14px" }}>{ROTULO_CURTO[f.tipo]}</span>
                  : util ? <i style={{ width: 8, height: 8, borderRadius: 99, background: "var(--color-accent-fill)" }} aria-label="Dia de aula" /> : <span />}
              </div>
            );
          })}
        </div>
        <p className="t-legenda" style={{ color: "var(--color-text-secondary)", margin: "12px 0 0" }}>Ponto verde: dia com aula, de 01/02 a 30/06 de 2027. O calendário do 2º semestre entra quando a faculdade divulgar.</p>
      </section>
      <section>
        <h2 className="t-h3" style={{ margin: "0 0 12px" }}>Datas do mês</h2>
        {doMes.length === 0 ? <EstadoVazio titulo="Nenhuma data neste mês" texto="Sem feriados, provas ou marcos do calendário." /> : (
          <div style={{ display: "grid", gap: 8 }}>{doMes.map((f) => (
            <div key={f.data} className="card" style={{ display: "flex", gap: 12, alignItems: "center", padding: 12 }}>
              <span className="t-h3" style={{ minWidth: 56 }}>{periodoCurto(f)}</span>
              <span style={{ flex: 1 }}><span className="t-corpo-semi" style={{ display: "block" }}>{f.nome}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{ROTULO_TIPO[f.tipo]}</span></span>
            </div>
          ))}</div>
        )}
      </section>
    </div>
  );
}

export default function Agenda() {
  const [vista, setVista] = useState<"semana" | "mes">("semana");
  return (
    <>
      <Titulo sub={vista === "semana" ? "dezembro" : "2027"}>Agenda</Titulo>
      <div style={{ marginBottom: 20 }}><FaixaCena curta /></div>
      <div role="tablist" style={{ display: "inline-flex", padding: 4, borderRadius: 999, background: "var(--color-bg-subtle)", marginBottom: 20 }}>
        {(["semana", "mes"] as const).map((v) => (
          <button key={v} role="tab" aria-selected={vista === v} onClick={() => setVista(v)} className="toque"
            style={{ border: 0, padding: "8px 20px", borderRadius: 999, font: "600 14px var(--font-text)", background: vista === v ? "var(--color-accent-fill)" : "transparent", color: vista === v ? "var(--color-text-on-accent)" : "var(--color-text-primary)" }}>{v === "semana" ? "Semana" : "Mês"}</button>
        ))}
      </div>
      {vista === "semana" ? <Semana /> : <Mes />}
    </>
  );
}
