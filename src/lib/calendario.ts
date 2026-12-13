/* Calendário 2027 com feriados nacionais. Datas móveis calculadas pela Páscoa (algoritmo de Meeus). */
export type Feriado = { data: string; nome: string; tipo: "feriado" | "facultativo" };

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

export function feriados(ano = 2027): Feriado[] {
  const p = pascoa(ano);
  const fixo = (m: number, d: number) => `${ano}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const lista: Feriado[] = [
    { data: fixo(1, 1), nome: "Confraternização Universal", tipo: "feriado" },
    { data: iso(soma(p, -48)), nome: "Carnaval", tipo: "facultativo" },
    { data: iso(soma(p, -47)), nome: "Carnaval", tipo: "facultativo" },
    { data: iso(soma(p, -2)), nome: "Sexta-feira Santa", tipo: "feriado" },
    { data: fixo(4, 21), nome: "Tiradentes", tipo: "feriado" },
    { data: fixo(5, 1), nome: "Dia do Trabalho", tipo: "feriado" },
    { data: iso(soma(p, 60)), nome: "Corpus Christi", tipo: "facultativo" },
    { data: fixo(9, 7), nome: "Independência do Brasil", tipo: "feriado" },
    { data: fixo(10, 12), nome: "Nossa Senhora Aparecida", tipo: "feriado" },
    { data: fixo(11, 2), nome: "Finados", tipo: "feriado" },
    { data: fixo(11, 15), nome: "Proclamação da República", tipo: "feriado" },
    { data: fixo(11, 20), nome: "Consciência Negra", tipo: "feriado" },
    { data: fixo(12, 25), nome: "Natal", tipo: "feriado" },
  ];
  return lista.sort((a, b) => a.data.localeCompare(b.data));
}
export const FERIADOS_2027 = feriados(2027);
export const feriadoDe = (data: string) => FERIADOS_2027.find((f) => f.data === data);
export const chave = (ano: number, mes: number, dia: number) => `${ano}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
export const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
export const dataCurta = (d: string) => { const [, m, dia] = d.split("-"); return `${dia}/${m}`; };
