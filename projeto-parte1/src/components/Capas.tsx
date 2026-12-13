"use client";
import { useEffect, useState } from "react";
import { CAPAS, capaUrl, type CapaId } from "@/lib/ilustracoes";

/* Capas do perfil (D107, D109): ilustrações escolhidas pelo usuário. Os arquivos ficam em public/ilustracoes/capas. */
export { CAPAS };
export type { CapaId };
const CHAVE = "deadline-capa";
export const lerCapa = (): CapaId => { try { const v = localStorage.getItem(CHAVE) as CapaId; if (CAPAS.some((c) => c.id === v)) return v; } catch {} return "montanhas"; };
export const salvarCapa = (id: CapaId) => { try { localStorage.setItem(CHAVE, id); window.dispatchEvent(new Event("capa-mudou")); } catch {} };
export function useCapa() { const [c, setC] = useState<CapaId>("montanhas"); useEffect(() => { const ler = () => setC(lerCapa()); ler(); window.addEventListener("capa-mudou", ler); return () => window.removeEventListener("capa-mudou", ler); }, []); return c; }

export function Capa({ id, altura = 200 }: { id: CapaId; altura?: number }) {
  const nome = CAPAS.find((c) => c.id === id)?.nome ?? id;
  const [anterior, setAnterior] = useState<CapaId>(id);
  // a capa antiga fica embaixo até a nova terminar de aparecer (troca suave, D99)
  useEffect(() => { const t = setTimeout(() => setAnterior(id), 520); return () => clearTimeout(t); }, [id]);
  const estilo = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" } as const;
  return (
    <div style={{ position: "relative", width: "100%", height: altura, overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={capaUrl(anterior)} alt="" width={1600} height={400} decoding="async" style={estilo} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={id} src={capaUrl(id)} alt={`Capa: ${nome}`} width={1600} height={400} decoding="async" className="capa-fade" style={estilo} />
    </div>
  );
}
