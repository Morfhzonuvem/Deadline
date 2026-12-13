"use client";
import Link from "next/link";
import { useState } from "react";
import { TEMAS, TEMAS_ESPECIAIS } from "@/lib/exemplo";
import { Icon } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";
import { refazerIntro } from "@/components/Introducao";
import { useRouter } from "next/navigation";
import { CLIMAS, PERIODOS, ROTULO_CLIMA, ROTULO_PERIODO, Cena, periodoAgora, salvarPrefCena, usePrefCena } from "@/components/Cena";

export default function Config() {
  const [tema, setTema] = useState("auto");
  const avisar = useAviso();
  const rota = useRouter();
  const aplicar = (id: string) => {
    setTema(id);
    avisar(id === "auto" ? "Tema automático" : `Tema ${id}`);
    const r = document.documentElement;
    if (id === "auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", id);
  };
  const PONTOS: Record<string, string[]> = { auto: ["#F2E9D8", "#101010", "#98C11D"], claro: ["#F2E9D8", "#F9F5EA", "#98C11D"], escuro: ["#101010", "#202020", "#BFFF00"] };
  const pref = usePrefCena();
  const opcoes = [{ id: "auto", nome: "Automático" }, ...TEMAS];
  return (
    <>
      <Link href="/perfil" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Perfil</Link>
      <Titulo sub="Aparência e preferências">Configurações</Titulo>
      <h2 className="t-h3" style={{ margin: "0 0 10px" }}>Temas</h2>
      <div role="radiogroup" aria-label="Tema" style={{ display: "grid", gap: 8, maxWidth: 480 }}>
        {opcoes.map((o) => (
          <button key={o.id} role="radio" aria-checked={tema === o.id} onClick={() => aplicar(o.id)} className="card toque"
            style={{ display: "flex", alignItems: "center", gap: 12, textAlign: "left", borderColor: tema === o.id ? "var(--color-border-strong)" : undefined, borderWidth: tema === o.id ? 2 : 1 }}>
            <span style={{ display: "inline-flex" }} aria-hidden="true">{PONTOS[o.id].map((c, i) => <i key={i} style={{ width: 20, height: 20, borderRadius: 99, background: c, border: "1.5px solid var(--color-border-strong)", marginLeft: i ? -6 : 0 }} />)}</span>
            <span style={{ flex: 1 }} className="t-corpo-semi">{o.nome}</span>
            {tema === o.id && <Icon nome="confirmar" tamanho={20} />}
          </button>
        ))}
        {TEMAS_ESPECIAIS.map((n) => (
          <div key={n} className="card" style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.7 }}>
            <span className="t-corpo-semi" style={{ flex: 1 }}>{n}</span><span className="chip">Em breve</span>
          </div>
        ))}
      </div>
      <h2 className="t-h3" style={{ margin: "24px 0 4px" }}>Ilustração do Dashboard, Agenda e Aulas</h2>
      <p className="t-pequeno" style={{ margin: "0 0 10px", color: "var(--color-text-secondary)", maxWidth: 480 }}>Automática segue o horário e o clima combinados. Manual deixa a cena que você escolher, só neste aparelho.</p>
      <div role="radiogroup" aria-label="Modo da ilustração" style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {(["auto", "manual"] as const).map((m) => (
          <button key={m} role="radio" aria-checked={pref.modo === m} className="chip toque" onClick={() => { salvarPrefCena({ ...pref, modo: m }); avisar(m === "auto" ? "Ilustração automática" : "Ilustração manual"); }}
            style={{ cursor: "pointer", border: pref.modo === m ? "2px solid var(--color-border-strong)" : "1px solid var(--color-border-default)", height: 40, padding: "0 16px" }}>{m === "auto" ? "Automática" : "Manual"}</button>
        ))}
      </div>
      <div style={{ display: "grid", gap: 10, maxWidth: 480 }}>
        <div role="radiogroup" aria-label="Período" style={{ display: "flex", gap: 6, flexWrap: "wrap", opacity: pref.modo === "auto" ? 0.5 : 1 }}>
          {PERIODOS.map((p) => (
            <button key={p} role="radio" aria-checked={pref.periodo === p} disabled={pref.modo === "auto"} className="chip toque" onClick={() => salvarPrefCena({ ...pref, periodo: p })}
              style={{ cursor: "pointer", border: pref.periodo === p ? "2px solid var(--color-border-strong)" : "1px solid var(--color-border-default)" }}>{ROTULO_PERIODO[p]}</button>
          ))}
        </div>
        <div role="radiogroup" aria-label="Clima" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {CLIMAS.map((c) => (
            <button key={c} role="radio" aria-checked={pref.clima === c} className="chip toque" onClick={() => salvarPrefCena({ ...pref, clima: c })}
              style={{ cursor: "pointer", border: pref.clima === c ? "2px solid var(--color-border-strong)" : "1px solid var(--color-border-default)" }}>{ROTULO_CLIMA[c]}</button>
          ))}
        </div>
        <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid var(--color-border-default)", aspectRatio: "5/2" }}>
          <Cena periodo={pref.modo === "auto" ? periodoAgora() : pref.periodo} clima={pref.clima} />
        </div>
        <p className="t-legenda" style={{ margin: 0, color: "var(--color-text-secondary)" }}>No modo automático o clima ainda é o que você escolher aqui. A previsão real entra na fase 2.</p>
      </div>
      <h2 className="t-h3" style={{ margin: "24px 0 10px" }}>Ajuda</h2>
      <button className="botao sec" onClick={() => { refazerIntro(); rota.push("/dashboard"); }}>Rever tutorial</button>
    </>
  );
}
