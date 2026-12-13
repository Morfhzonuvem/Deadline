/* Calendário 2027 com feriados nacionais. Datas móveis calculadas pela Páscoa (algoritmo de Meeus). */
/* tipo: "feriado" e "emenda" são sem aula; "facultativo" depende do admin; início, prova e último dia são marcos do semestre.
   "ate" faz o evento valer por vários dias (provas). */
export type TipoEvento = "feriado" | "emenda" | "facultativo" | "inicio" | "prova" | "ultimo";
export type Feriado = { data: string; ate?: string; nome: string; tipo: TipoEvento };
export const ehSemAula = (f: Feriado) => f.tipo === "feriado" || f.tipo === "emenda";
export const ROTULO_TIPO: Record<TipoEvento, string> = { feriado: "Feriado, sem aula", emenda: "Emenda, sem aula", facultativo: "Ponto facultativo", inicio: "Início", prova: "Prova", ultimo: "Último dia letivo" };
export const ROTULO_CURTO: Record<TipoEvento, string> = { feriado: "Sem aula", emenda: "Sem aula", facultativo: "Facultativo", inicio: "Início", prova: "Prova", ultimo: "Fim do semestre" };
export const periodoCurto = (f: Feriado) => (f.ate ? `${dataCurta(f.data)} a ${dataCurta(f.ate)}` : dataCurta(f.data));

function pascoa(ano: number): Date {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia);
}
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const soma = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/* Calendário acadêmico do 1º semestre de 2027, conforme a faculdade (enviado em 13/12/2026).
   O 2º semestre entra quando o calendário for divulgado; até lá só valem os feriados nacionais da segunda metade do ano. */
export function feriados(ano = 2027): Feriado[] {
  const d = (m: number, dia: number) => `${ano}-${String(m).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
  const lista: Feriado[] = [
    { data: d(1, 1), nome: "Confraternização Universal", tipo: "feriado" },
    { data: d(2, 1), nome: "Início das aulas, calouros e ingressantes", tipo: "inicio" },
    { data: d(2, 2), nome: "Início das aulas, veteranos", tipo: "inicio" },
    { data: d(2, 8), nome: "Emenda de feriado, Carnaval", tipo: "emenda" },
    { data: d(2, 9), nome: "Carnaval", tipo: "feriado" },
    { data: d(2, 10), nome: "Emenda de feriado, Carnaval", tipo: "emenda" },
    { data: d(2, 16), nome: "Início das Práticas Extensionistas", tipo: "inicio" },
    { data: d(3, 9), nome: "Início das Disciplinas Digitais Regulares", tipo: "inicio" },
    { data: d(3, 26), nome: "Paixão de Cristo, Sexta-feira Santa", tipo: "feriado" },
    { data: d(3, 27), nome: "Emenda de feriado, Paixão de Cristo", tipo: "emenda" },
    { data: d(3, 29), ate: d(4, 9), nome: "Aplicação da Prova P1 (revezamento por área)", tipo: "prova" },
    { data: d(4, 6), nome: "Início das Dependências (DPs) e Adaptações, em Estudo Dirigido e Disciplinas Digitais", tipo: "inicio" },
    { data: d(4, 21), nome: "Tiradentes", tipo: "feriado" },
    { data: d(5, 1), nome: "Dia do Trabalho", tipo: "feriado" },
    { data: d(5, 8), nome: "Prova Substitutiva da P1", tipo: "prova" },
    { data: d(5, 10), ate: d(5, 21), nome: "Prova Integrativa (revezamento por área)", tipo: "prova" },
    { data: d(5, 27), nome: "Corpus Christi", tipo: "feriado" },
    { data: d(5, 28), ate: d(5, 29), nome: "Emenda de feriado, Corpus Christi", tipo: "emenda" },
    { data: d(5, 31), ate: d(6, 10), nome: "Aplicação da Prova P2 (revezamento por área)", tipo: "prova" },
    { data: d(6, 12), nome: "Prova Substitutiva da P2", tipo: "prova" },
    { data: d(6, 21), ate: d(6, 25), nome: "Semana de Prova Final, disciplinas presenciais e remotas", tipo: "prova" },
    { data: d(6, 30), nome: "Último dia letivo do 1º semestre de 2027", tipo: "ultimo" },
    // segunda metade do ano: só feriados nacionais por enquanto
    { data: d(9, 7), nome: "Independência do Brasil", tipo: "feriado" },
    { data: d(10, 12), nome: "Nossa Senhora Aparecida", tipo: "feriado" },
    { data: d(11, 2), nome: "Finados", tipo: "feriado" },
    { data: d(11, 15), nome: "Proclamação da República", tipo: "feriado" },
    { data: d(11, 20), nome: "Consciência Negra", tipo: "feriado" },
    { data: d(12, 25), nome: "Natal", tipo: "feriado" },
  ];
  return lista.sort((a, b) => a.data.localeCompare(b.data));
}
export const FERIADOS_2027 = feriados(2027);
/* Evento do dia: prefere o que tira a aula (feriado, emenda), depois prova, depois os marcos. */
const PESO: Record<TipoEvento, number> = { feriado: 0, emenda: 1, prova: 2, facultativo: 3, ultimo: 4, inicio: 5 };
export const feriadoDe = (data: string) =>
  FERIADOS_2027.filter((f) => data >= f.data && data <= (f.ate ?? f.data)).sort((a, b) => PESO[a.tipo] - PESO[b.tipo])[0];
export const INICIO_SEMESTRE = "2027-02-01";
export const FIM_SEMESTRE = "2027-06-30";
export const chave = (ano: number, mes: number, dia: number) => `${ano}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
export const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
export const dataCurta = (d: string) => { const [, m, dia] = d.split("-"); return `${dia}/${m}`; };
