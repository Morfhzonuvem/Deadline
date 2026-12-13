"use client";
import { useState } from "react";
import { INTEGRANTES } from "@/lib/exemplo";
import { Icon } from "@/components/Icon";
import { Line, FORMAS, type Forma } from "@/components/Line";
import { Titulo } from "@/components/Pecas";
import { useAviso } from "@/components/Aviso";
import { Campo, Painel, estiloInput } from "@/components/FormAdmin";

type Pessoa = { nome: string; ra: string; papel: string; ativo: boolean; line: { forma: Forma; cor: string; humor: "parado" | "feliz" | "pensando" } };

/* Admin: liberar, bloquear e cadastrar RAs. Por enquanto só na memória da tela, o banco entra na fase 2. */
export default function RAs() {
  const [lista, setLista] = useState<Pessoa[]>(INTEGRANTES.map((p) => ({ ...p })));
  const [form, setForm] = useState<null | { i: number | null; nome: string; ra: string; papel: string }>(null);
  const [erro, setErro] = useState("");
  const avisar = useAviso();

  function salvar() {
    if (!form) return;
    const ra = form.ra.trim();
    if (!form.nome.trim()) return setErro("Escreva o nome da pessoa.");
    if (!/^\d{5,}$/.test(ra)) return setErro("O RA tem só números, com 5 dígitos ou mais.");
    if (lista.some((p, k) => p.ra === ra && k !== form.i)) return setErro("Esse RA já está na lista.");
    setErro("");
    if (form.i === null) setLista((l) => [...l, { nome: form.nome.trim(), ra, papel: form.papel, ativo: true, line: { forma: FORMAS[l.length % FORMAS.length], cor: "#7B4DFF", humor: "parado" } }]);
    else setLista((l) => l.map((p, k) => (k === form.i ? { ...p, nome: form.nome.trim(), ra, papel: form.papel } : p)));
    avisar(form.i === null ? "RA liberado" : "Dados salvos");
    setForm(null);
  }

  return (
    <>
      <Titulo sub="Quem pode entrar no app. Só admins veem esta tela.">RAs e integrantes</Titulo>
      <div style={{ display: "grid", gap: 8, maxWidth: 640 }}>
        {lista.map((p, i) => (
          <div key={p.ra} className="card" style={{ display: "flex", alignItems: "center", gap: 12, padding: 12 }}>
            <span style={{ width: 44, height: 44, borderRadius: 99, background: "var(--color-bg-subtle)", display: "grid", placeItems: "center", flex: "none" }}><Line {...p.line} tamanho={36} /></span>
            <span style={{ flex: 1, minWidth: 0 }}><span className="t-corpo-semi" style={{ display: "block" }}>{p.nome}</span><span className="t-legenda" style={{ color: "var(--color-text-secondary)" }}>RA {p.ra} · {p.papel}</span></span>
            <span className="chip">{p.ativo ? "Liberado" : "Bloqueado"}</span>
            <button className="toque" aria-label={`Editar ${p.nome}`} onClick={() => { setErro(""); setForm({ i, nome: p.nome, ra: p.ra, papel: p.papel }); }} style={{ border: "1px solid var(--color-border-default)", background: "transparent", borderRadius: 12, width: 40, height: 40, display: "grid", placeItems: "center", color: "var(--color-text-primary)" }}><Icon nome="editar" tamanho={20} /></button>
            <button className="toque" aria-label={p.ativo ? `Bloquear ${p.nome}` : `Liberar ${p.nome}`} onClick={() => { setLista((l) => l.map((x, k) => (k === i ? { ...x, ativo: !x.ativo } : x))); avisar(p.ativo ? "RA bloqueado" : "RA liberado"); }} style={{ border: "1px solid var(--color-border-default)", background: "transparent", borderRadius: 12, width: 40, height: 40, display: "grid", placeItems: "center", color: "var(--color-text-primary)" }}><Icon nome={p.ativo ? "bloquear" : "liberar"} tamanho={20} /></button>
          </div>
        ))}
        {form ? (
          <Painel titulo={form.i === null ? "Adicionar RA" : "Editar integrante"} onFechar={() => setForm(null)}>
            <Campo rotulo="Nome">{(id) => <input id={id} style={estiloInput} value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Nome da pessoa" />}</Campo>
            <Campo rotulo="RA" dica="Só números. O RA é a única chave de entrada.">{(id) => <input id={id} inputMode="numeric" autoComplete="off" style={estiloInput} value={form.ra} onChange={(e) => setForm({ ...form, ra: e.target.value })} placeholder="Ex.: 0000000" />}</Campo>
            <Campo rotulo="Papel">{(id) => (
              <select id={id} style={estiloInput} value={form.papel} onChange={(e) => setForm({ ...form, papel: e.target.value })}><option>Integrante</option><option>Admin</option></select>
            )}</Campo>
            <p className="t-legenda" style={{ margin: 0, color: "var(--color-text-secondary)" }}>A pessoa escolhe o próprio Line no primeiro acesso.</p>
            {erro && <p role="alert" className="t-pequeno" style={{ margin: 0, color: "var(--color-text-danger)" }}>{erro}</p>}
            <button type="submit" className="botao toque" onClick={salvar}><Icon nome="confirmar" tamanho={18} /> Salvar</button>
          </Painel>
        ) : (
          <button className="botao toque" onClick={() => { setErro(""); setForm({ i: null, nome: "", ra: "", papel: "Integrante" }); }}><Icon nome="adicionar" tamanho={18} /> Adicionar RA</button>
        )}
      </div>
    </>
  );
}
