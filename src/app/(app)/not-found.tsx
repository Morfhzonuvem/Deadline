import Link from "next/link";
import { EstadoVazio } from "@/components/Pecas";

export default function NaoEncontrado() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 480 }}>
      <EstadoVazio titulo="Página não encontrada" texto="O endereço mudou ou nunca existiu." />
      <Link href="/dashboard" className="botao">Voltar ao Dashboard</Link>
    </div>
  );
}
