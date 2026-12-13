/* Manifesto das ilustrações (D109). Para trocar qualquer imagem, basta substituir o arquivo em public/ilustracoes
   mantendo o mesmo nome (e a mesma proporção). Nada no código precisa mudar. */
export type Periodo = "manha" | "tarde" | "noite" | "aula";
export type Clima = "sol" | "nublado" | "chuva" | "tempestade";
const BASE = "/ilustracoes";

export const fundoUrl = (p: Periodo, c: Clima) => `${BASE}/fundos/${p === "aula" ? "em_aula_noite" : p}_${c}.webp`;
export const salaUrl = (c: Clima) => `${BASE}/sala/sala_aula_${c}.webp`;
export const capaUrl = (id: string) => `${BASE}/capas/capa_${id}.webp`;

export const CAPAS = [
  { id: "montanhas", nome: "Montanhas" }, { id: "porsol", nome: "Pôr do sol" }, { id: "lua", nome: "Lua" },
  { id: "deserto", nome: "Deserto" }, { id: "mar", nome: "Mar" }, { id: "floresta", nome: "Floresta" },
  { id: "arcoiris", nome: "Arco-íris" }, { id: "cidade", nome: "Cidade" }, { id: "espaco", nome: "Espaço" },
] as const;
export type CapaId = (typeof CAPAS)[number]["id"];

export const ENTRADAS = ["clareira", "porsol", "fogueira", "praia", "parque"] as const;
export const entradaUrl = (n: string, orient: "paisagem" | "retrato") => `${BASE}/entrada/entrada_${n}_${orient}.webp`;

export const ADESIVOS = [
  { id: "amei", n: "01", nome: "Amei" }, { id: "genial", n: "02", nome: "Genial" }, { id: "boa_ideia", n: "03", nome: "Boa ideia" },
  { id: "duvida", n: "04", nome: "Dúvida" }, { id: "atencao", n: "05", nome: "Atenção" }, { id: "feito", n: "06", nome: "Feito" },
  { id: "arrasou", n: "07", nome: "Arrasou" }, { id: "sono", n: "08", nome: "Sono" }, { id: "prazo", n: "09", nome: "Prazo" },
  { id: "perdi", n: "10", nome: "Perdi" }, { id: "curti", n: "11", nome: "Curti" }, { id: "comemorar", n: "12", nome: "Comemorar" },
] as const;
export const adesivoUrl = (a: { id: string; n: string }) => `${BASE}/adesivos/adesivo_${a.n}_${a.id}.png`;

/* Horário das aulas (noite). A confirmar com a turma: por enquanto 19:00 às 22:40, de segunda a sexta. */
export const AULA_INICIO = 19;
export const AULA_FIM = 22 + 40 / 60;
