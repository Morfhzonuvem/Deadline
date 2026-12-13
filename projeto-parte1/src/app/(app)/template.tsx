/* O template recria a tela a cada troca de rota, e é isso que dispara a animação de entrada (D99). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="tela-entra">{children}</div>;
}
