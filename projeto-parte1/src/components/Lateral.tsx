"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AVISOS, ENTREGAS, corDisciplina } from "@/lib/exemplo";
import { FERIADOS_2027, MESES, chave, feriadoDe, periodoCurto } from "@/lib/calendario";
import { Icon } from "./Icon";

function MiniMes() {
  const [hoje, setHoje] = useState<Date | null>(null);
  useEffect(() => setHoje(new Date()), []);
  if (!hoje) return <div className="skeleton" style={{ height: 220 }} />;
  const ano = hoje.getFullYear(), mes = hoje.getMonth();
  const primeiro = new Date(ano, mes, 1).getDay();
  const dias = new Date(ano, mes + 1, 0).getDate();
  const celulas = [...Array(primeiro).fill(0), ...Array.from({ length: dias }, (_, i) => i + 1)];
  return (
    <div>
      <p className="t-corpo-semi" style={{ margin: "0 0 8px" }}>{MESES[mes]} de {ano}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, textAlign: "center" }}>
        {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => <span key={i} className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{d}</span>)}
        {celulas.map((d, i) => {
          const eh = d === hoje.getDate();
          const f = d ? feriadoDe(chave(ano, mes, d)) : undefined;
          return <span key={i} className="t-pequeno" style={{ height: 28, display: "grid", placeItems: "center", borderRadius: 99, background: eh ? "var(--color-accent-fill)" : "transparent", color: eh ? "var(--color-text-on-accent)" : "var(--color-text-primary)", fontWeight: eh ? 700 : 400, outline: f ? "1.5px solid var(--color-danger-fill)" : "none" }}>{d || ""}</span>;
        })}
      </div>
    </div>
  );
}

export function Lateral() {
  const caminho = usePathname();
  if (caminho.startsWith("/perfil")) return null; // o perfil ocupa a área toda
  const hojeIso = chave(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  const proximo = FERIADOS_2027.find((f) => (f.ate ?? f.data) >= hojeIso) ?? FERIADOS_2027[0];
  return (
    <aside className="lateral" aria-label="Resumo">
      <section className="card"><MiniMes /><Link href="/agenda" className="t-pequeno-semi" style={{ display: "inline-flex", gap: 4, alignItems: "center", marginTop: 10 }}>Abrir calendário <Icon nome="seta-direita" tamanho={14} /></Link></section>
      <section className="card" style={{ display: "grid", gap: 10 }}>
        <h2 className="t-h3" style={{ margin: 0 }}>Avisos</h2>
        {AVISOS.filter((a) => !a.lido).map((a) => <Link key={a.id} href="/avisos" className="toque" style={{ display: "grid", gap: 2 }}><span className="t-pequeno-semi">{a.titulo}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{a.texto}</span></Link>)}
      </section>
      <section className="card" style={{ display: "grid", gap: 10 }}>
        <h2 className="t-h3" style={{ margin: 0 }}>Próximas entregas</h2>
        {ENTREGAS.map((e) => (
          <Link key={e.id} href={`/trabalhos/${e.id}`} className="toque" style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ width: 4, alignSelf: "stretch", borderRadius: 2, background: corDisciplina(e.disciplina).fundo }} />
            <span style={{ flex: 1 }}><span className="t-pequeno-semi" style={{ display: "block" }}>{e.titulo}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{e.prazo}</span></span>
          </Link>
        ))}
      </section>
      <section className="card"><p className="t-legenda" style={{ margin: 0, color: "var(--color-text-secondary)" }}>Próxima data do calendário</p><p className="t-pequeno-semi" style={{ margin: 0 }}>{proximo.nome}, {periodoCurto(proximo)}</p></section>
    </aside>
  );
}
