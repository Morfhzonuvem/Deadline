import { DISCIPLINAS } from "@/lib/exemplo";
import { Aula } from "./Aula";

export function generateStaticParams() { return DISCIPLINAS.map((d) => ({ id: String(d.id) })); }
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Aula id={Number(id)} />;
}
