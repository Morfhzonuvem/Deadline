"use client";
import { useState } from "react";
import { AVISOS } from "@/lib/exemplo";
import { Icon } from "@/components/Icon";
import { Titulo, EstadoVazio } from "@/components/Pecas";

export default function Avisos() {
  const [lista, setLista] = useState(AVISOS);
  return (
    <>
      <Titulo sub="Só aparecem aqui dentro do app">Avisos</Titulo>
      <div style={{ display: "grid", gap: 10, maxWidth: 640 }}>
        {lista.length === 0 && <EstadoVazio titulo="Tudo em dia" texto="Nenhum aviso novo. Bom sinal." />}
        {lista.map((a) => (
          <article key={a.id} className="card toque" onClick={() => setLista((l) => l.map((x) => (x.id === a.id ? { ...x, lido: true } : x)))}
            style={{ display: "flex", gap: 12, alignItems: "flex-start", borderColor: a.lido ? undefined : "var(--color-border-strong)" }}>
            <span style={{ width: 10, height: 10, marginTop: 8, borderRadius: 99, background: a.lido ? "transparent" : a.urgente ? "var(--color-danger-fill)" : "var(--color-accent-fill)", border: a.lido ? "1.5px solid var(--color-border-default)" : 0, flex: "none" }} />
            <div style={{ flex: 1 }}>
              <p className="t-corpo-semi" style={{ margin: 0 }}>{a.titulo}</p>
              <p className="t-pequeno" style={{ margin: "2px 0 0", color: "var(--color-text-secondary)" }}>{a.texto}</p>
            </div>
            <span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{a.quando}</span>
          </article>
        ))}
        {lista.length > 0 && <button className="botao sec" onClick={() => setLista((l) => l.map((x) => ({ ...x, lido: true })))}><Icon nome="confirmar" tamanho={18} /> Marcar tudo como lido</button>}
      </div>
    </>
  );
}
