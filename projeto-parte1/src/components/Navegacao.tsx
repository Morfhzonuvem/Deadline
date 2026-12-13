"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type NomeIcone } from "./Icon";
import { Logo } from "./Logo";
import { MeuLine } from "./MeuLine";

const ABAS: { href: string; nome: string; icone: NomeIcone }[] = [
  { href: "/dashboard", nome: "Dashboard", icone: "dashboard" },
  { href: "/agenda", nome: "Agenda", icone: "agenda" },
  { href: "/aulas", nome: "Aulas", icone: "aulas" },
  { href: "/trabalhos", nome: "Trabalhos", icone: "trabalhos" },
  { href: "/perfil", nome: "Perfil", icone: "perfil" },
];

const MENU_GERAL: { href: string; nome: string; icone: NomeIcone }[] = [
  { href: "/dashboard", nome: "Dashboard", icone: "dashboard" },
  { href: "/agenda", nome: "Agenda", icone: "agenda" },
  { href: "/aulas", nome: "Aulas", icone: "aulas" },
  { href: "/trabalhos", nome: "Trabalhos", icone: "trabalhos" },
  { href: "/ferramentas", nome: "Ferramentas", icone: "ferramentas" },
  { href: "/avisos", nome: "Avisos", icone: "avisos" },
];

const MENU_ADMIN: { href: string; nome: string; icone: NomeIcone }[] = [
  { href: "/admin/ras", nome: "RAs e integrantes", icone: "administracao" },
  { href: "/admin/disciplinas", nome: "Disciplinas", icone: "aulas" },
  { href: "/admin/grade", nome: "Grade e horários", icone: "agenda" },
  { href: "/admin/calendario", nome: "Calendário", icone: "agenda" },
  { href: "/admin/semestres", nome: "Semestres", icone: "trabalhos" },
];

/** Rodapé do celular: barra escura com curva sobre o item ativo e bolinha de acento (D62, D92). */
export function Rodape() {
  const caminho = usePathname();
  const indice = Math.max(0, ABAS.findIndex((a) => caminho.startsWith(a.href)));
  const cx = 45 + 75 * indice; // centro do item ativo, em unidades do desenho (390 de largura)
  const R = 24;
  // Uma curva só, centrada em 0, que desliza até o item ativo (D62, D99). A barra escala com a tela.
  const d = `M-800 ${R} L-64 ${R} C-34 ${R} -30 0 0 0 C30 0 34 ${R} 64 ${R} L800 ${R} L800 80 L-800 80 Z`;

  return (
    <nav className="rodape" aria-label="Navegação principal">
      <svg viewBox="0 0 390 80" preserveAspectRatio="none" width="100%" height="80" style={{ position: "absolute", inset: 0, overflow: "hidden" }} aria-hidden="true">
        <g className="rodape-curva" style={{ transform: `translateX(${cx}px)` }}><path d={d} fill="var(--color-bg-inverse)" /></g>
      </svg>
      <span aria-hidden="true" className="rodape-bolinha" style={{ position: "absolute", top: 4, left: 0, width: "20%", height: 48, display: "grid", placeItems: "center", transform: `translateX(${indice * 100}%)`, pointerEvents: "none" }}>
        <span key={indice} className="rodape-icone" style={{ width: 48, height: 48, borderRadius: 999, background: "var(--color-accent-fill)", display: "grid", placeItems: "center", color: "var(--color-text-on-accent)" }}>
          <Icon nome={ABAS[indice].icone} ativo />
        </span>
      </span>
      <ul style={{ position: "absolute", inset: 0, margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>
        {ABAS.map((a, i) => {
          const ativo = i === indice;
          return (
            <li key={a.href} style={{ position: "relative" }}>
              <Link href={a.href} className="toque" aria-current={ativo ? "page" : undefined}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%", paddingBottom: 6, gap: 4, color: "var(--color-text-inverse)" }}>
                {!ativo && <span style={{ position: "absolute", top: 34 }}><Icon nome={a.icone} /></span>}
                <span style={{ font: "600 12px/16px var(--font-text)", color: ativo ? "var(--color-accent-fill)" : "var(--color-text-inverse)", opacity: ativo ? 1 : 0.85 }}>{a.nome}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Menu da direita (tablet e notebook): Geral e Administração (D24, D38, D64). */
export function MenuDireita({ admin = true }: { admin?: boolean }) {
  const caminho = usePathname();
  const item = (m: { href: string; nome: string; icone: NomeIcone }) => {
    const ativo = caminho.startsWith(m.href);
    return (
      <Link key={m.href} href={m.href} className="toque menu-item" aria-current={ativo ? "page" : undefined}
        style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: "var(--radius-md)", font: "600 14px/20px var(--font-text)",
          background: ativo ? "var(--color-accent-fill)" : "transparent", color: ativo ? "var(--color-text-on-accent)" : "var(--color-text-primary)" }}>
        <Icon nome={m.icone} tamanho={22} ativo={ativo && ["dashboard", "agenda", "aulas", "trabalhos", "perfil"].includes(m.icone)} />
        {m.nome}
      </Link>
    );
  };
  return (
    <nav className="menu" aria-label="Menu">
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <Logo tamanho={40} />
        <span className="t-h3">Deadline</span>
      </div>
      <span className="t-rotulo" style={{ color: "var(--color-text-secondary)", margin: "4px 0" }}>Geral</span>
      {MENU_GERAL.map(item)}
      {admin && (
        <>
          <span className="t-rotulo" style={{ color: "var(--color-text-secondary)", margin: "10px 0 2px" }}>Administração</span>
          {MENU_ADMIN.map(item)}
        </>
      )}
      <div style={{ marginTop: "auto", display: "flex", gap: 8, alignItems: "center" }}>
        <Link href="/perfil" className="toque" style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 10, padding: 10, borderRadius: "var(--radius-lg)", background: "var(--color-bg-subtle)", font: "600 14px/20px var(--font-text)" }}>
          <MeuLine tamanho={36} /><span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Ana Exemplo</span>
        </Link>
        <Link href="/" className="toque" aria-label="Sair" style={{ width: 44, height: 44, borderRadius: "var(--radius-lg)", display: "grid", placeItems: "center", border: "1px solid var(--color-border-default)" }}><Icon nome="sair" tamanho={20} /></Link>
      </div>
    </nav>
  );
}
