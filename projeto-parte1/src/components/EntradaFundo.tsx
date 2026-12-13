"use client";
import { useEffect, useState } from "react";
import { ENTRADAS, entradaUrl } from "@/lib/ilustracoes";

/* Fundo em tela cheia da entrada (D81, D109): carrossel com 5 cenas, paisagem no notebook e retrato no celular.
   Com "reduzir movimento" ligado, fica numa cena só. */
export function EntradaFundo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(Math.floor(Math.random() * ENTRADAS.length));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % ENTRADAS.length), 9000);
    return () => clearInterval(t);
  }, []);
  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: -2, background: "#1E1B3A" }}>
      {ENTRADAS.map((n, k) => (
        <picture key={n}>
          <source media="(orientation: portrait)" srcSet={entradaUrl(n, "retrato")} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={entradaUrl(n, "paisagem")} alt="" decoding="async" loading={k === 0 ? "eager" : "lazy"}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: k === i ? 1 : 0, transition: "opacity 1.4s ease" }} />
        </picture>
      ))}
    </div>
  );
}
