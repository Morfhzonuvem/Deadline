"use client";
import { useEffect, useState } from "react";
import { fundoUrl, salaUrl, AULA_FIM, AULA_INICIO, type Clima, type Periodo } from "@/lib/ilustracoes";

export type { Clima, Periodo };
export const PERIODOS: Periodo[] = ["manha", "tarde", "noite", "aula"];
export const CLIMAS: Clima[] = ["sol", "nublado", "chuva", "tempestade"];
export const ROTULO_PERIODO: Record<Periodo, string> = { manha: "Manhã", tarde: "Tarde", noite: "Noite", aula: "Em aula (noite)" };
export const ROTULO_CLIMA: Record<Clima, string> = { sol: "Céu limpo", nublado: "Nublado", chuva: "Chuva", tempestade: "Tempestade" };

/* Todas as aulas são à noite (D108): "aula" é o período de aula, de segunda a sexta. */
export function periodoAgora(d = new Date()): Periodo {
  const h = d.getHours() + d.getMinutes() / 60;
  const util = d.getDay() % 6 !== 0;
  if (util && h >= AULA_INICIO && h < AULA_FIM) return "aula";
  if (h >= 5 && h < 12) return "manha";
  if (h >= 12 && h < 18) return "tarde";
  return "noite";
}

/* Preferência de cena (Configurações): automática ou escolhida à mão. Fica só neste aparelho. */
export type PrefCena = { modo: "auto" | "manual"; periodo: Periodo; clima: Clima };
const CHAVE = "deadline-cena";
const PADRAO: PrefCena = { modo: "auto", periodo: "manha", clima: "sol" };
export const lerPrefCena = (): PrefCena => {
  try { const v = JSON.parse(localStorage.getItem(CHAVE) || "null"); if (v && PERIODOS.includes(v.periodo) && CLIMAS.includes(v.clima) && (v.modo === "auto" || v.modo === "manual")) return v; } catch {}
  return PADRAO;
};
export const salvarPrefCena = (p: PrefCena) => { try { localStorage.setItem(CHAVE, JSON.stringify(p)); window.dispatchEvent(new Event("cena-mudou")); } catch {} };
export function usePrefCena() {
  const [p, setP] = useState<PrefCena>(PADRAO);
  useEffect(() => { const ler = () => setP(lerPrefCena()); ler(); window.addEventListener("cena-mudou", ler); return () => window.removeEventListener("cena-mudou", ler); }, []);
  return p;
}

export function Cena({ periodo, clima, sala = false, altura }: { periodo: Periodo; clima: Clima; sala?: boolean; altura?: number }) {
  const rotulo = sala ? `Sala de aula à noite, ${ROTULO_CLIMA[clima].toLowerCase()} lá fora` : `${ROTULO_PERIODO[periodo]}, ${ROTULO_CLIMA[clima].toLowerCase()}`;
  const src = sala ? salaUrl(clima) : fundoUrl(periodo, clima);
  const [falhou, setFalhou] = useState<string | null>(null);
  if (falhou === src) {
    return <div role="img" aria-label={`Ilustração não encontrada: ${rotulo}`} style={{ width: "100%", height: altura ?? "100%", display: "grid", placeItems: "center", textAlign: "center", padding: 12, background: "var(--color-bg-subtle)", color: "var(--color-text-secondary)", font: "600 12px var(--font-text)" }}>Ilustração não encontrada em {src}</div>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={`Ilustração: ${rotulo}`} width={1600} height={640} decoding="async" onError={() => setFalhou(src)}
    style={{ width: "100%", height: altura ?? "100%", display: "block", objectFit: "cover", objectPosition: sala ? "center bottom" : "center 65%" }} />;
}

/* Faixa de ilustração: segue a preferência salva (automática ou manual). Na tela de Aulas, mostra a sala com o clima. */
export function FaixaCena({ curta = false, sala = false, legenda }: { curta?: boolean; sala?: boolean; previa?: boolean; fixo?: Periodo; legenda?: string }) {
  const pref = usePrefCena();
  const [auto, setAuto] = useState<Periodo>("noite");
  useEffect(() => setAuto(periodoAgora()), []);
  const periodo = pref.modo === "auto" ? auto : pref.periodo;
  const clima = pref.clima;
  return (
    <section aria-label="Ilustração do momento">
      <div className={curta ? "faixa faixa-curta" : "faixa"} style={{ borderRadius: 20, overflow: "hidden", border: "1px solid var(--color-border-default)", position: "relative", background: "var(--color-bg-subtle)" }}>
        <Cena periodo={periodo} clima={clima} sala={sala} />
        {legenda && <span className="t-legenda" style={{ position: "absolute", left: 12, bottom: 10, background: "color-mix(in srgb, var(--color-bg-surface) 82%, transparent)", color: "var(--color-text-primary)", padding: "3px 10px", borderRadius: 99, fontWeight: 600 }}>{legenda}</span>}
      </div>
    </section>
  );
}
