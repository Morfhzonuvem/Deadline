"use client";
import { useState } from "react";
import { Titulo } from "@/components/Pecas";
import { Icon } from "@/components/Icon";
import { useAviso } from "@/components/Aviso";

type Semestre = { nome: string; periodo: string; disciplinas: number; trabalhos: number; entregues: number; atual?: boolean };
const INICIAL: Semestre[] = [
  { nome: "2026.2", periodo: "Ago a Dez de 2026", disciplinas: 5, trabalhos: 18, entregues: 14, atual: true },
  { nome: "2026.1", periodo: "Fev a Jun de 2026", disciplinas: 5, trabalhos: 21, entregues: 21 },
];

/* Admin: histórico de semestres. Encerrar guarda tudo como leitura e abre um semestre vazio. */
export default function Semestres() {
  const [lista, setLista] = useState<Semestre[]>(INICIAL);
  const [confirmar, setConfirmar] = useState(false);
  const avisar = useAviso();
  const encerrar = () => {
    setLista((l) => [{ nome: "2027.1", periodo: "Fev a Jun de 2027", disciplinas: 0, trabalhos: 0, entregues: 0, atual: true }, ...l.map((s) => ({ ...s, atual: false }))]);
    setConfirmar(false);
    avisar("Semestre encerrado e arquivado");
  };
  const atual = lista.find((s) => s.atual);
  return (
    <>
      <Titulo sub="Semestres antigos ficam guardados só para consulta.">Histórico de semestres</Titulo>
      <div style={{ display: "grid", gap: 8, maxWidth: 640 }}>
        {lista.map((s) => (
          <div key={s.nome} className="card" style={{ display: "flex", alignItems: "center", gap: 12, padding: 14 }}>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="t-corpo-semi" style={{ display: "block" }}>Semestre {s.nome}</span>
              <span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{s.periodo} · {s.disciplinas} disciplinas · {s.entregues} de {s.trabalhos} trabalhos entregues</span>
            </span>
            <span className="chip">{s.atual ? "Em andamento" : "Arquivado"}</span>
          </div>
        ))}
        {atual && !confirmar && <button className="botao sec toque" onClick={() => setConfirmar(true)}>Encerrar semestre {atual.nome}</button>}
        {confirmar && atual && (
          <div className="card" role="alertdialog" aria-label="Confirmar encerramento" style={{ display: "grid", gap: 12, padding: 20, borderColor: "var(--color-border-strong)", borderWidth: 2 }}>
            <p className="t-corpo-semi" style={{ margin: 0 }}>Encerrar o semestre {atual.nome}?</p>
            <p className="t-pequeno" style={{ margin: 0, color: "var(--color-text-secondary)" }}>Trabalhos, notas e arquivos viram só leitura. Um semestre novo e vazio é aberto. Dá para consultar o antigo aqui depois.</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="botao toque" style={{ flex: 1 }} onClick={encerrar}><Icon nome="confirmar" tamanho={18} /> Encerrar</button>
              <button className="botao sec toque" onClick={() => setConfirmar(false)}>Cancelar</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
