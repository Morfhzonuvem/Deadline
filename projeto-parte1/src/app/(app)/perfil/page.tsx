"use client";
import Link from "next/link";
import { useState } from "react";
import { LINKS } from "@/lib/exemplo";
import { Icon, type NomeIcone } from "@/components/Icon";
import { MeuLine } from "@/components/MeuLine";
import { CAPAS, Capa, salvarCapa, useCapa } from "@/components/Capas";
import { useAviso } from "@/components/Aviso";

const ATALHOS: { href: string; nome: string; icone: NomeIcone }[] = [
  { href: "/perfil/editar", nome: "Editar perfil e line", icone: "editar" },
  { href: "/perfil/configuracoes", nome: "Configurações e temas", icone: "configuracoes" },
  { href: "/avisos", nome: "Avisos", icone: "avisos" },
  { href: "/admin/ras", nome: "Administração", icone: "administracao" },
];

export default function Perfil() {
  const capa = useCapa();
  const avisar = useAviso();
  const [escolhendo, setEscolhendo] = useState(false);
  return (
    <>
      <section className="card" style={{ padding: 9 }}>
        <div style={{ position: "relative", borderRadius: 18, overflow: "hidden" }}>
          <Capa id={capa} altura={260} />
          <button className="botao" onClick={() => setEscolhendo((v) => !v)} aria-expanded={escolhendo} style={{ position: "absolute", right: 12, top: 12, minHeight: 40, padding: "0 14px", font: "600 14px var(--font-text)" }}><Icon nome="editar" tamanho={16} /> Trocar capa</button>
        </div>
        {escolhendo && (
          <div role="radiogroup" aria-label="Capa do perfil" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 8, padding: "12px 8px 4px" }}>
            {CAPAS.map((c) => (
              <button key={c.id} role="radio" aria-checked={capa === c.id} onClick={() => { salvarCapa(c.id); avisar(`Capa: ${c.nome}`); }} className="toque"
                style={{ padding: 0, borderRadius: 12, overflow: "hidden", border: capa === c.id ? "3px solid var(--color-border-strong)" : "1px solid var(--color-border-default)", background: "none" }}>
                <Capa id={c.id} altura={64} /><span className="t-legenda" style={{ display: "block", padding: "4px 0", fontWeight: 600 }}>{c.nome}</span>
              </button>
            ))}
          </div>
        )}
        <div style={{ padding: "0 24px 20px", marginTop: -56, display: "flex", gap: 20, alignItems: "flex-end", flexWrap: "wrap", position: "relative" }}>
          <div style={{ border: "5px solid var(--color-bg-surface)", borderRadius: 999, background: "var(--color-bg-subtle)", width: 124, height: 124, display: "grid", placeItems: "center" }}><MeuLine tamanho={108} fundo={false} /></div>
          <div style={{ flex: 1, minWidth: 200, paddingBottom: 4 }}>
            <h1 className="t-h1" style={{ margin: "40px 0 6px" }}>Ana Exemplo</h1>
            <span className="chip">RA 0000000</span>
          </div>
          <Link href="/perfil/editar" className="botao escuro toque"><Icon nome="editar" tamanho={18} /> Editar perfil</Link>
        </div>
      </section>
      <div className="duas" style={{ marginTop: 24, alignItems: "start" }}>
        <section style={{ display: "grid", gap: 8 }}>
          <h2 className="t-h3" style={{ margin: "0 0 4px" }}>Atalhos</h2>
          {ATALHOS.map((a) => (
            <Link key={a.href} href={a.href} className="card toque" style={{ display: "flex", gap: 12, alignItems: "center", padding: 14 }}>
              <Icon nome={a.icone} /><span className="t-corpo-semi" style={{ flex: 1 }}>{a.nome}</span><Icon nome="seta-direita" tamanho={18} />
            </Link>
          ))}
        </section>
        <section style={{ display: "grid", gap: 8 }}>
          <h2 className="t-h3" style={{ margin: "0 0 4px" }}>Links da turma</h2>
          {LINKS.map((l) => (
            <a key={l.titulo} href="#" className="card toque" style={{ display: "flex", gap: 12, alignItems: "center", padding: 14 }}>
              <Icon nome={l.icone} /><span style={{ flex: 1 }}><span className="t-corpo-semi" style={{ display: "block" }}>{l.titulo}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{l.detalhe}</span></span><Icon nome="link-externo" tamanho={18} />
            </a>
          ))}
          <Link href="/" className="botao sec" style={{ marginTop: 8 }}><Icon nome="sair" tamanho={18} /> Sair</Link>
        </section>
      </div>
    </>
  );
}
