import { FormularioRA } from "@/components/FormularioRA";
import { EntradaFundo } from "@/components/EntradaFundo";

/* Entrada (D81, D107): a ilustração ocupa a tela inteira (carrossel), a caixa de login fica no centro com vidro e blur,
   e o nome "Deadline" fica fora da caixa, centralizado um pouco acima. */
export default function Entrada() {
  return (
    <main className="entrada" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 24, position: "relative", isolation: "isolate" }}>
      <EntradaFundo />
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: -1, background: "linear-gradient(rgba(10,8,20,.18), rgba(10,8,20,.34))" }} />
      <div style={{ display: "grid", gap: 16, justifyItems: "center", width: "100%", maxWidth: 420 }}>
        <h1 className="t-display" style={{ margin: 0, color: "#F9F5EA", textShadow: "0 2px 14px rgba(0,0,0,.55)", textAlign: "center" }}>Deadline</h1>
        <FormularioRA />
      </div>
    </main>
  );
}
