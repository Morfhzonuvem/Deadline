import Link from "next/link";
import { MenuDireita, Rodape } from "@/components/Navegacao";
import { AvisoProvider } from "@/components/Aviso";
import { Lateral } from "@/components/Lateral";
import { Introducao } from "@/components/Introducao";
import { Icon } from "@/components/Icon";
import { AVISOS } from "@/lib/exemplo";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const novos = AVISOS.filter((a) => !a.lido).length;
  return (
    <AvisoProvider>
      <div className="app">
        <div className="miolo">
          <div style={{ minWidth: 0 }}>
            <div className="topo">
              <span />
              <Link href="/avisos" className="sino toque" aria-label={`Avisos, ${novos} novos`}><Icon nome="avisos" tamanho={22} />{novos > 0 && <b>{novos}</b>}</Link>
            </div>
            <main className="conteudo tela-entra">{children}</main>
          </div>
          <Lateral />
        </div>
        <Rodape />
        <MenuDireita />
        <Introducao />
      </div>
    </AvisoProvider>
  );
}
