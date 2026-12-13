"use client";
import { useState } from "react";
import { DISCIPLINAS, corDisciplina, nomeDisciplina } from "@/lib/exemplo";
import { Icon } from "@/components/Icon";
import { EstadoVazio, Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";
import { Campo, Painel, estiloInput } from "@/components/FormAdmin";

const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
type Horario = { id: number; disciplina: number; dia: number; inicio: string; fim: string; sala: string; professor: string };
const INICIAL: Horario[] = [
  { id: 1, disciplina: 1, dia: 0, inicio: "19:00", fim: "20:40", sala: "Sala 000", professor: "Prof. Nome" },
  { id: 2, disciplina: 4, dia: 0, inicio: "21:00", fim: "22:40", sala: "Sala 000", professor: "Prof. Nome" },
  { id: 3, disciplina: 3, dia: 1, inicio: "19:00", fim: "20:40", sala: "Sala 000", professor: "Prof. Nome" },
  { id: 4, disciplina: 5, dia: 1, inicio: "21:00", fim: "22:40", sala: "Sala 000", professor: "Prof. Nome" },
];

/* Admin: cadastro e edição dos horários. Cada horário gera as aulas da semana (a geração real entra na fase 2). */
export default function Grade() {
  const [lista, setLista] = useState<Horario[]>(INICIAL);
  const [form, setForm] = useState<null | Horario>(null);
  const [erro, setErro] = useState("");
  const avisar = useAviso();

  function salvar() {
    if (!form) return;
    if (form.fim <= form.inicio) return setErro("O fim precisa ser depois do início.");
    const choque = lista.find((h) => h.id !== form.id && h.dia === form.dia && form.inicio < h.fim && h.inicio < form.fim);
    if (choque) return setErro(`Choca com ${nomeDisciplina(choque.disciplina).nome} (${choque.inicio} às ${choque.fim}) nesse dia.`);
    setErro("");
    setLista((l) => (l.some((h) => h.id === form.id) ? l.map((h) => (h.id === form.id ? form : h)) : [...l, form]));
    avisar("Horário salvo");
    setForm(null);
  }
  const remover = (id: number) => { setLista((l) => l.filter((h) => h.id !== id)); avisar("Horário removido"); setForm(null); };

  return (
    <>
      <Titulo sub="Dias e horários de cada disciplina geram as aulas automaticamente. Aulas à noite, de segunda a sexta.">Grade e horários</Titulo>
      <div style={{ display: "grid", gap: 16, maxWidth: 640 }}>
        {lista.length === 0 && <EstadoVazio titulo="Nenhum horário cadastrado" texto="Adicione o primeiro horário para gerar as aulas da semana." />}
        {DIAS.map((nome, d) => {
          const doDia = lista.filter((h) => h.dia === d).sort((a, b) => a.inicio.localeCompare(b.inicio));
          if (!doDia.length) return null;
          return (
            <section key={nome} aria-label={nome} style={{ display: "grid", gap: 8 }}>
              <h2 className="t-h3" style={{ margin: 0 }}>{nome}</h2>
              {doDia.map((h) => {
                const c = corDisciplina(h.disciplina);
                return (
                  <div key={h.id} className="card" style={{ display: "flex", alignItems: "center", gap: 12, padding: 12 }}>
                    <span className="t-pequeno-semi" style={{ minWidth: 92 }}>{h.inicio} às {h.fim}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="t-legenda" style={{ background: c.fundo, color: c.texto, padding: "3px 8px", borderRadius: 6, display: "inline-block" }}>{nomeDisciplina(h.disciplina).nome}</span>
                      <span className="t-legenda" style={{ display: "block", marginTop: 4, color: "var(--color-text-secondary)" }}>{h.sala} · {h.professor}</span>
                    </span>
                    <button className="toque" aria-label="Editar horário" onClick={() => { setErro(""); setForm(h); }} style={{ border: "1px solid var(--color-border-default)", background: "transparent", borderRadius: 12, width: 40, height: 40, display: "grid", placeItems: "center", color: "var(--color-text-primary)" }}><Icon nome="editar" tamanho={20} /></button>
                  </div>
                );
              })}
            </section>
          );
        })}
        {form ? (
          <Painel titulo={lista.some((h) => h.id === form.id) ? "Editar horário" : "Novo horário"} onFechar={() => setForm(null)}>
            <Campo rotulo="Disciplina">{(id) => <select id={id} style={estiloInput} value={form.disciplina} onChange={(e) => setForm({ ...form, disciplina: Number(e.target.value) })}>{DISCIPLINAS.map((d) => <option key={d.id} value={d.id}>{d.nome}</option>)}</select>}</Campo>
            <Campo rotulo="Dia da semana">{(id) => <select id={id} style={estiloInput} value={form.dia} onChange={(e) => setForm({ ...form, dia: Number(e.target.value) })}>{DIAS.map((n, i) => <option key={n} value={i}>{n}</option>)}</select>}</Campo>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Campo rotulo="Início">{(id) => <input id={id} type="time" style={estiloInput} value={form.inicio} onChange={(e) => setForm({ ...form, inicio: e.target.value })} />}</Campo>
              <Campo rotulo="Fim">{(id) => <input id={id} type="time" style={estiloInput} value={form.fim} onChange={(e) => setForm({ ...form, fim: e.target.value })} />}</Campo>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Campo rotulo="Sala">{(id) => <input id={id} style={estiloInput} value={form.sala} onChange={(e) => setForm({ ...form, sala: e.target.value })} />}</Campo>
              <Campo rotulo="Professor">{(id) => <input id={id} style={estiloInput} value={form.professor} onChange={(e) => setForm({ ...form, professor: e.target.value })} />}</Campo>
            </div>
            {erro && <p role="alert" className="t-pequeno" style={{ margin: 0, color: "var(--color-text-danger)" }}>{erro}</p>}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="submit" className="botao toque" style={{ flex: 1 }} onClick={salvar}><Icon nome="confirmar" tamanho={18} /> Salvar</button>
              {lista.some((h) => h.id === form.id) && <button type="button" className="botao sec toque" onClick={() => remover(form.id)}>Remover</button>}
            </div>
          </Painel>
        ) : (
          <button className="botao toque" onClick={() => { setErro(""); setForm({ id: Date.now(), disciplina: DISCIPLINAS[0].id, dia: 0, inicio: "19:00", fim: "20:40", sala: "", professor: "" }); }}><Icon nome="adicionar" tamanho={18} /> Novo horário</button>
        )}
      </div>
    </>
  );
}
