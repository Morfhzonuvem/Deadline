import { Carregando, EstadoErro, EstadoVazio, SemPermissao, Titulo } from "@/components/Pecas";

export default function Estados() {
  return (
    <>
      <Titulo sub="Vazio, carregando, erro e sem permissão">Estados padrão</Titulo>
      <div style={{ display: "grid", gap: 24, maxWidth: 640 }}>
        <EstadoVazio titulo="Nada por aqui" texto="Quando houver itens, eles aparecem nesta área." />
        <Carregando />
        <EstadoErro />
        <SemPermissao />
      </div>
    </>
  );
}
