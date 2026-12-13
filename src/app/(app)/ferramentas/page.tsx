import Link from "next/link";
import { Icon, type NomeIcone } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";

const FERRAMENTAS: { href: string; nome: string; texto: string; icone: NomeIcone }[] = [
  { href: "/ferramentas/mapas", nome: "Mapas mentais", texto: "Organize ideias de um trabalho em um mapa, com ramos que você abre e fecha.", icone: "mapa-mental" },
  { href: "/ferramentas/planejador", nome: "Planejador semanal", texto: "Distribua suas tarefas pelos dias da semana e marque o que foi feito.", icone: "agenda" },
  { href: "/ferramentas/caderno", nome: "Caderno digital", texto: "Notas livres e pessoais, separadas das anotações de aula.", icone: "caderno" },
];

export default function Ferramentas() {
  return (
    <>
      <Titulo sub="Para pensar, planejar e anotar">Ferramentas</Titulo>
      <div className="tres">
        {FERRAMENTAS.map((f) => (
          <Link key={f.href} href={f.href} className="card toque" style={{ display: "grid", gap: 10, alignContent: "start" }}>
            <span style={{ width: 48, height: 48, borderRadius: 14, background: "var(--color-accent-fill)", color: "var(--color-text-on-accent)", display: "grid", placeItems: "center" }}><Icon nome={f.icone} tamanho={26} /></span>
            <h2 className="t-h3" style={{ margin: 0 }}>{f.nome}</h2>
            <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>{f.texto}</p>
            <span className="t-pequeno-semi" style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>Abrir <Icon nome="seta-direita" tamanho={14} /></span>
          </Link>
        ))}
      </div>
    </>
  );
}
