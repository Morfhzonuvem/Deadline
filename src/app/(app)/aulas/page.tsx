import Link from "next/link";
import { DISCIPLINAS, corDisciplina } from "@/lib/exemplo";
import { Icon } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";
import { FaixaCena } from "@/components/Cena";

export default function Aulas() {
  return (
    <>
      <Titulo sub="3º semestre">Aulas</Titulo>
      <div style={{ marginBottom: 24 }}><FaixaCena sala legenda="A turma em aula" /></div>
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
        {DISCIPLINAS.map((d) => {
          const c = corDisciplina(d.id);
          return (
            <Link key={d.id} href={`/aulas/${d.id}`} className="card toque" style={{ display: "grid", gap: 10 }}>
              <div style={{ height: 8, borderRadius: 4, background: c.fundo }} />
              <h2 className="t-h3" style={{ margin: 0 }}>{d.nome}</h2>
              <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)", display: "flex", gap: 6, alignItems: "center" }}><Icon nome="professor" tamanho={16} /> Prof. Nome · <Icon nome="sala" tamanho={16} /> Sala 000</p>
              <p className="t-pequeno-semi" style={{ margin: 0, display: "flex", alignItems: "center", gap: 4 }}>Ver anotações <Icon nome="seta-direita" tamanho={16} /></p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
