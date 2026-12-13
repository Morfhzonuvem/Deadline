"use client";
import { createContext, useCallback, useContext, useRef, useState } from "react";

type Ctx = (texto: string, desfazer?: () => void) => void;
const AvisoCtx = createContext<Ctx>(() => {});
export const useAviso = () => useContext(AvisoCtx);

/* Aviso curto de confirmação (Nielsen 1 e 3): aparece no topo, some sozinho, pode oferecer "Desfazer". */
export function AvisoProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<{ texto: string; desfazer?: () => void } | null>(null);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const mostrar = useCallback<Ctx>((texto, desfazer) => {
    setItem({ texto, desfazer }); clearTimeout(t.current); t.current = setTimeout(() => setItem(null), 4000);
  }, []);
  return (
    <AvisoCtx.Provider value={mostrar}>
      {children}
      {item && (
        <div role="status" className="aviso-curto" style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 60, background: "var(--color-bg-inverse)", color: "var(--color-text-inverse)", padding: "12px 18px", borderRadius: 14, display: "flex", gap: 16, alignItems: "center", font: "600 14px var(--font-text)", boxShadow: "0 6px 20px rgba(0,0,0,.25)" }}>
          {item.texto}
          {item.desfazer && <button onClick={() => { item.desfazer?.(); setItem(null); }} style={{ background: "none", border: 0, color: "var(--color-accent-fill)", font: "700 14px var(--font-text)", textDecoration: "underline" }}>Desfazer</button>}
        </div>
      )}
    </AvisoCtx.Provider>
  );
}
