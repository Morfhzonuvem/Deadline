"use client";
import { useState } from "react";
import { FERIADOS_2027, dataCurta } from "@/lib/calendario";
import { Titulo } from "@/components/Pecas";
import { Icon } from "@/components/Icon";
import { useAviso } from "@/components/Aviso";
import { Campo, estiloInput } from "@/components/FormAdmin";

/* Admin: calendário acadêmico. Início e fim do semestre e quais feriados viram "sem aula". */
export default function Calendario() {
  const [inicio, setInicio] = useState("2027-02-01");
  const [fim, setFim] = useState("2027-07-02");
  const [sem, setSem] = useState<Record<string, boolean>>(() => Object.fromEntries(FERIADOS_2027.map((f) => [f.data, f.tipo === "feriado"])));
  const avisar = useAviso();
  const invalido = fim <= inicio;
  return (
    <>
      <Titulo sub="Datas do semestre e dias sem aula. A Agenda e a grade usam estas datas.">Calendário acadêmico</Titulo>
      <div className="duas" style={{ alignItems: "start" }}>
        <section className="card" style={{ display: "grid", gap: 14 }} aria-label="Semestre">
          <h2 className="t-h3" style={{ margin: 0 }}>Semestre 2027.1</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Campo rotulo="Início das aulas">{(id) => <input id={id} type="date" style={estiloInput} value={inicio} onChange={(e) => setInicio(e.target.value)} />}</Campo>
            <Campo rotulo="Fim das aulas">{(id) => <input id={id} type="date" style={estiloInput} value={fim} onChange={(e) => setFim(e.target.value)} />}</Campo>
          </div>
          {invalido && <p role="alert" className="t-pequeno" style={{ margin: 0, color: "var(--color-text-danger)" }}>O fim precisa ser depois do início.</p>}
          <button className="botao toque" disabled={invalido} onClick={() => avisar("Semestre salvo")}><Icon nome="confirmar" tamanho={18} /> Salvar datas</button>
        </section>
        <section aria-label="Feriados">
          <h2 className="t-h3" style={{ margin: "0 0 4px" }}>Feriados de 2027</h2>
          <p className="t-pequeno" style={{ margin: "0 0 12px", color: "var(--color-text-secondary)" }}>Feriados nacionais já vêm marcados como sem aula. Nos pontos facultativos, você decide.</p>
          <div style={{ display: "grid", gap: 8 }}>
            {FERIADOS_2027.map((f) => (
              <label key={f.data} className="card toque" style={{ display: "flex", gap: 12, alignItems: "center", padding: 10, cursor: "pointer" }}>
                <span className="t-pequeno-semi" style={{ minWidth: 48 }}>{dataCurta(f.data)}</span>
                <span className="t-pequeno" style={{ flex: 1 }}>{f.nome}<span className="t-legenda" style={{ display: "block", color: "var(--color-text-secondary)" }}>{f.tipo === "feriado" ? "Feriado" : "Ponto facultativo"}</span></span>
                <span className="t-legenda" style={{ fontWeight: 600 }}>Sem aula</span>
                <input type="checkbox" checked={!!sem[f.data]} onChange={(e) => setSem({ ...sem, [f.data]: e.target.checked })} style={{ width: 22, height: 22, accentColor: "var(--color-accent-fill)" }} />
              </label>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
