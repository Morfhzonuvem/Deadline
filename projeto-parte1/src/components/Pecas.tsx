"use client";
import { Icon } from "./Icon";
import { corDisciplina, nomeDisciplina, ROTULO_STATUS, type Status } from "@/lib/exemplo";

export function ChipDisciplina({ id }: { id: number }) {
  const c = corDisciplina(id);
  return <span className="t-legenda" style={{ background: c.fundo, color: c.texto, padding: "3px 8px", borderRadius: 6 }}>{nomeDisciplina(id).nome}</span>;
}

export function SeloStatus({ status }: { status: Status }) {
  const atrasada = status === "atrasada";
  return (
    <span className={`t-legenda ${atrasada ? "selo-urgente" : ""}`} style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 999, fontWeight: 600,
      background: atrasada ? "var(--color-danger-fill)" : status === "em-producao" ? "var(--color-bg-subtle)" : "var(--color-bg-base)",
      color: atrasada ? "var(--color-text-on-danger)" : "var(--color-text-primary)",
      border: status === "a-fazer" || status === "entregue" ? "1px solid var(--color-border-default)" : "none" }}>
      <Icon nome={status} tamanho={14} /> {ROTULO_STATUS[status]}
    </span>
  );
}

export function Titulo({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <header style={{ marginBottom: 20 }}>
      <h1 className="t-h1" style={{ margin: 0 }}>{children}</h1>
      {sub && <p className="t-corpo" style={{ margin: "4px 0 0", color: "var(--color-text-secondary)" }}>{sub}</p>}
    </header>
  );
}

export function EstadoVazio({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div style={{ border: "2px dashed var(--color-border-default)", borderRadius: 16, padding: 32, display: "grid", justifyItems: "center", gap: 8, textAlign: "center", color: "var(--color-text-secondary)" }}>
      <Icon nome="vazio" tamanho={32} />
      <p className="t-corpo-semi" style={{ margin: 0, color: "var(--color-text-primary)" }}>{titulo}</p>
      <p className="t-pequeno" style={{ margin: 0 }}>{texto}</p>
    </div>
  );
}

export function Carregando({ linhas = 3 }: { linhas?: number }) {
  return (
    <div role="status" aria-label="Carregando" style={{ display: "grid", gap: 12, maxWidth: 640 }}>
      {Array.from({ length: linhas }).map((_, i) => <div key={i} className="skeleton" style={{ height: 88, borderRadius: 16 }} />)}
    </div>
  );
}

export function EstadoErro({ texto = "Não deu para carregar agora." }: { texto?: string }) {
  return (
    <div role="alert" style={{ border: "2px solid var(--color-danger-fill)", borderRadius: 16, padding: 24, display: "grid", gap: 10, justifyItems: "start" }}>
      <p className="t-corpo-semi" style={{ margin: 0 }}>Algo travou</p>
      <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>{texto} Confira a conexão e tente de novo.</p>
      <button className="botao" type="button" onClick={() => location.reload()}>Tentar de novo</button>
    </div>
  );
}

export function SemPermissao() {
  return <EstadoVazio titulo="Só admins entram aqui" texto="Peça a um dos administradores se precisar de acesso." />;
}
