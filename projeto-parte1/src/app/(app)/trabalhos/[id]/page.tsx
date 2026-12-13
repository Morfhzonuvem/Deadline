import { TAREFAS } from "@/lib/exemplo";
import { Detalhe } from "./Detalhe";

export function generateStaticParams() { return TAREFAS.map((t) => ({ id: String(t.id) })); }
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Detalhe id={Number(id)} />;
}
