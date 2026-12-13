"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EditorLine } from "./EditorLine";
import { Line, lerLine, type EstadoLine, LINE_PADRAO } from "./Line";

const CHAVE = "deadline-intro";
export const refazerIntro = () => { try { localStorage.removeItem(CHAVE); } catch {} };

const PASSOS = [
  { t: "Este é o seu Dashboard", x: "Aqui você vê as aulas de hoje e as entregas que estão chegando. É a primeira coisa que vai abrir todo dia." },
  { t: "Agenda e calendário", x: "A Agenda mostra a semana e o mês de 2027, com os feriados. Dia de feriado vira sem aula sozinho." },
  { t: "Trabalhos em grupo", x: "Cada trabalho é dividido em funções, cada uma com responsável, prazo, arquivos e comentários." },
  { t: "Aulas e anotações", x: "Escreva suas notas de cada aula, veja as dos colegas e reaja com adesivos." },
  { t: "Avisos e perfil", x: "O sino mostra o que precisa de atenção. No perfil você troca tema, capa e este personagem, quando quiser." },
];

/* Introdução: Dashboard com blur, montagem do line no centro e tutorial guiado por ele (D104). */
export function Introducao() {
  const caminho = usePathname();
  const [aberta, setAberta] = useState(false);
  const [passo, setPasso] = useState(-1); // -1 = montar o line
  const [line, setLine] = useState<EstadoLine>(LINE_PADRAO);
  useEffect(() => { try { if (!localStorage.getItem(CHAVE)) setAberta(true); } catch {} setLine(lerLine()); }, []);
  if (!aberta || caminho !== "/dashboard") return null;
  const fechar = () => { try { localStorage.setItem(CHAVE, "feito"); } catch {} setAberta(false); };
  const ultimo = passo === PASSOS.length - 1;
  return (
    <div role="dialog" aria-modal="true" aria-label="Introdução" style={{ position: "fixed", inset: 0, zIndex: 50, display: "grid", placeItems: "center", padding: 20, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", background: "color-mix(in srgb, var(--color-bg-base) 55%, transparent)" }}>
      <div className="card tela-entra" style={{ width: "100%", maxWidth: 440, padding: 24, display: "grid", gap: 16, borderRadius: 24, justifyItems: "center", textAlign: "center" }}>
        {passo < 0 ? (
          <>
            <h1 className="t-h2" style={{ margin: 0 }}>Monte o seu line</h1>
            <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>É o personagem que representa você no app. Escolha a forma, a cor e a expressão. Dá para mudar depois no perfil.</p>
            <EditorLine aoMudar={setLine} />
            <button className="botao" style={{ width: "100%" }} onClick={() => setPasso(0)}>Pronto, vamos ver o app</button>
          </>
        ) : (
          <>
            <Line {...line} humor={passo % 2 ? "feliz" : "parado"} tamanho={96} animado />
            <div style={{ background: "var(--color-bg-subtle)", borderRadius: 18, padding: "14px 16px", display: "grid", gap: 6 }} aria-live="polite">
              <h2 className="t-h3" style={{ margin: 0 }}>{PASSOS[passo].t}</h2>
              <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>{PASSOS[passo].x}</p>
            </div>
            <div style={{ display: "flex", gap: 6 }} aria-hidden="true">{PASSOS.map((_, n) => <i key={n} style={{ width: n === passo ? 24 : 8, height: 8, borderRadius: 99, background: n === passo ? "var(--color-accent-fill)" : "var(--color-border-default)", transition: "width 200ms" }} />)}</div>
            <div style={{ display: "flex", gap: 8, width: "100%" }}>
              <button className="botao" style={{ flex: 1 }} onClick={() => (ultimo ? fechar() : setPasso(passo + 1))}>{ultimo ? "Começar a usar" : "Próximo"}</button>
              {!ultimo && <button className="botao sec" onClick={fechar}>Pular</button>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
