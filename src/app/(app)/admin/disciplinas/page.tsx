"use client";
import { useState } from "react";
import { DISCIPLINAS } from "@/lib/exemplo";
import { Icon } from "@/components/Icon";
import { Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";
import { Campo, Painel, estiloInput } from "@/components/FormAdmin";

type Disc = { id: number; nome: string; cor: number; professor: string };
const cor = (n: number) => `var(--disc-${String(n).padStart(2, "0")})`;
const corTexto = (n: number) => `var(--disc-${String(n).padStart(2, "0")}-texto)`;

export default function Disciplinas() {
  const [lista, setLista] = useState<Disc[]>(DISCIPLINAS.map((d) => ({ id: d.id, nome: d.nome, cor: d.cor, professor: "Prof. Nome" })));
  const [form, setForm] = useState<null | Disc>(null);
  const [erro, setErro] = useState("");
  const avisar = useAviso();
  const usadas = new Set(lista.filter((d) => d.id !== form?.id).map((d) => d.cor));

  function salvar() {
    if (!form) return;
    if (!form.nome.trim()) return setErro("Escreva o nome da disciplina.");
    setErro("");
    setLista((l) => (l.some((d) => d.id === form.id) ? l.map((d) => (d.id === form.id ? { ...form, nome: form.nome.trim() } : d)) : [...l, { ...form, nome: form.nome.trim() }]));
    avisar("Disciplina salva");
    setForm(null);
  }
  const nova = () => { const livre = Array.from({ length: 20 }, (_, i) => i + 1).find((n) => !lista.some((d) => d.cor === n)) ?? 1; setErro(""); setForm({ id: Date.now(), nome: "", cor: livre, professor: "" }); };

  return (
    <>
      <Titulo sub="Cada disciplina usa uma das 20 cores do banco.">Disciplinas</Titulo>
      <div style={{ display: "grid", gap: 8, maxWidth: 640 }}>
        {lista.map((d) => (
          <div key={d.id} className="card" style={{ display: "flex", alignItems: "center", gap: 12, padding: 12 }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, background: cor(d.cor), flex: "none" }} />
            <span style={{ flex: 1, minWidth: 0 }}><span className="t-corpo-semi" style={{ display: "block" }}>{d.nome}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>{d.professor || "Professor a definir"}</span></span>
            <span className="chip">Cor {String(d.cor).padStart(2, "0")}</span>
            <button className="toque" aria-label={`Editar ${d.nome}`} onClick={() => { setErro(""); setForm(d); }} style={{ border: "1px solid var(--color-border-default)", background: "transparent", borderRadius: 12, width: 40, height: 40, display: "grid", placeItems: "center", color: "var(--color-text-primary)" }}><Icon nome="editar" tamanho={20} /></button>
          </div>
        ))}
        {form ? (
          <Painel titulo={lista.some((d) => d.id === form.id) ? "Editar disciplina" : "Nova disciplina"} onFechar={() => setForm(null)}>
            <Campo rotulo="Nome da disciplina">{(id) => <input id={id} style={estiloInput} value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />}</Campo>
            <Campo rotulo="Professor">{(id) => <input id={id} style={estiloInput} value={form.professor} onChange={(e) => setForm({ ...form, professor: e.target.value })} placeholder="Prof. Nome" />}</Campo>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="t-pequeno-semi" style={{ marginBottom: 6 }}>Cor</legend>
              <div role="radiogroup" aria-label="Cor da disciplina" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(52px, 1fr))", gap: 8 }}>
                {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={form.cor === n} aria-label={`Cor ${n}${usadas.has(n) ? ", já usada" : ""}`} className="toque" onClick={() => setForm({ ...form, cor: n })}
                    style={{ height: 44, borderRadius: 10, background: cor(n), color: corTexto(n), font: "700 13px var(--font-text)", border: form.cor === n ? "3px solid var(--color-border-strong)" : "1px solid var(--color-border-default)", opacity: usadas.has(n) ? 0.55 : 1 }}>
                    {form.cor === n ? <Icon nome="confirmar" tamanho={18} /> : String(n).padStart(2, "0")}
                  </button>
                ))}
              </div>
              <span className="t-legenda" style={{ color: "var(--color-text-secondary)", display: "block", marginTop: 6 }}>Cores já usadas aparecem mais claras. O número vai dentro do quadrado para não depender só da cor.</span>
            </fieldset>
            {erro && <p role="alert" className="t-pequeno" style={{ margin: 0, color: "var(--color-text-danger)" }}>{erro}</p>}
            <button type="submit" className="botao toque" onClick={salvar}><Icon nome="confirmar" tamanho={18} /> Salvar</button>
          </Painel>
        ) : (
          <button className="botao toque" onClick={nova}><Icon nome="adicionar" tamanho={18} /> Nova disciplina</button>
        )}
      </div>
    </>
  );
}
