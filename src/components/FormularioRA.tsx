"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

/* Login só por RA (D03, D21). Por enquanto só simula: a função de servidor entra na fase 2. */
export function FormularioRA() {
  const [ra, setRa] = useState("");
  const [erro, setErro] = useState("");
  const rota = useRouter();
  const nome = ra.trim() === "0000000" ? "Ana Exemplo" : "";

  function entrar(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\d{5,}$/.test(ra.trim())) { setErro("Digite o seu RA, só números."); return; }
    setErro("");
    rota.push("/dashboard");
  }

  return (
    <form onSubmit={entrar} className="vidro" style={{ borderRadius: 24, padding: 24, display: "grid", gap: 12, maxWidth: 420, width: "100%" }}>
      <label htmlFor="ra" className="t-corpo" style={{ color: "var(--color-text-primary)", fontWeight: 600 }}>Entre com o seu RA</label>
      <div style={{ display: "flex", gap: 8 }}>
        <input id="ra" inputMode="numeric" autoComplete="off" placeholder="Seu RA" value={ra} onChange={(e) => setRa(e.target.value)}
          style={{ flex: 1, minWidth: 0, height: 48, padding: "0 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border-default)", background: "color-mix(in srgb, var(--color-bg-surface) 70%, transparent)", color: "var(--color-text-primary)", font: "400 16px var(--font-text)" }} />
        {nome && <span className="chip" style={{ alignSelf: "center", height: 48, padding: "0 14px", borderRadius: "var(--radius-md)" }}>{nome}</span>}
      </div>
      {erro && <p role="alert" className="t-pequeno" style={{ margin: 0, color: "var(--color-text-danger)" }}>{erro}</p>}
      <button type="submit" className="toque" style={{ height: 48, borderRadius: "var(--radius-md)", border: 0, background: "var(--color-accent-fill)", color: "var(--color-text-on-accent)", font: "600 16px var(--font-text)" }}>Entrar</button>
      <p className="t-legenda" style={{ margin: 0, color: "var(--color-text-primary)" }}>Sem acesso? Fale com um dos admins</p>
    </form>
  );
}
