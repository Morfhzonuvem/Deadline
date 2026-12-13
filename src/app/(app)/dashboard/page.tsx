import Link from "next/link";
import { FaixaCena } from "@/components/Cena";
import { AULAS_HOJE, ENTREGAS, corDisciplina, nomeDisciplina } from "@/lib/exemplo";

export default function Dashboard() {
  return (
    <>
      <h1 className="t-h1" style={{ margin: "0 0 4px" }}>Olá, Ana</h1>
      <p className="t-corpo" style={{ margin: "0 0 24px", color: "var(--color-text-secondary)" }}>Hoje: {AULAS_HOJE.length} aulas. Esta semana: {ENTREGAS.length} entregas.</p>
      <div style={{ marginBottom: 24 }}><FaixaCena /></div>
      <div className="duas">
        <section>
          <h2 className="t-h3" style={{ margin: "0 0 12px" }}>Aulas de hoje</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {AULAS_HOJE.map((a) => (
              <Link key={a.inicio} href={`/aulas/${a.disciplina}`} className="card toque" style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <span style={{ width: 5, alignSelf: "stretch", borderRadius: 3, background: corDisciplina(a.disciplina).fundo }} />
                <div style={{ flex: 1 }}>
                  <p className="t-legenda" style={{ margin: 0, color: "var(--color-text-secondary)" }}>{a.inicio} às {a.fim}</p>
                  <p className="t-corpo-semi" style={{ margin: 0 }}>{nomeDisciplina(a.disciplina).nome}</p>
                  <p className="t-legenda" style={{ margin: 0, color: "var(--color-text-secondary)" }}>{a.sala} · {a.professor}</p>
                </div>
                {a.agora && <span className="t-rotulo" style={{ background: "var(--color-accent-fill)", color: "var(--color-text-on-accent)", padding: "4px 10px", borderRadius: 999 }}>Agora</span>}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2 className="t-h3" style={{ margin: "0 0 12px" }}>Entregas da semana</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {ENTREGAS.map((e) => {
              const c = corDisciplina(e.disciplina);
              return (
                <Link key={e.id} href={`/trabalhos/${e.id}`} className="card toque" style={{ display: "grid", gap: 8 }}>
                  <p className="t-corpo-semi" style={{ margin: 0 }}>{e.titulo}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                    <span className="t-legenda" style={{ background: c.fundo, color: c.texto, padding: "3px 8px", borderRadius: 6 }}>{nomeDisciplina(e.disciplina).nome}</span>
                    <span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{e.prazo}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
