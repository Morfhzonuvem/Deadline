"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EditorLine } from "@/components/EditorLine";
import { useAviso } from "@/components/Aviso";
import { Icon } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";

export default function Editar() {
  const rota = useRouter();
  const avisar = useAviso();
  return (
    <>
      <Link href="/perfil" className="voltar toque"><Icon nome="voltar" tamanho={18} /> Perfil</Link>
      <Titulo sub="O RA não muda. Quem altera é o admin.">Editar perfil</Titulo>
      <div className="duas" style={{ alignItems: "start" }}>
        <section className="card" style={{ display: "grid", gap: 12 }}>
          <h2 className="t-h3" style={{ margin: 0 }}>Seu line</h2>
          <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>Escolha o personagem, a cor e a expressão. A mudança já vale em todo o app.</p>
          <EditorLine />
        </section>
        <form onSubmit={(e) => { e.preventDefault(); avisar("Perfil salvo"); rota.push("/perfil"); }} style={{ display: "grid", gap: 16, alignContent: "start" }}>
          <label className="campo"><span>Nome de exibição</span><input defaultValue="Ana Exemplo" /></label>
          <label className="campo"><span>RA</span><input defaultValue="0000000" disabled /></label>
          <div style={{ display: "flex", gap: 8 }}><button className="botao" type="submit">Salvar</button><Link href="/perfil" className="botao sec">Cancelar</Link></div>
        </form>
      </div>
    </>
  );
}
