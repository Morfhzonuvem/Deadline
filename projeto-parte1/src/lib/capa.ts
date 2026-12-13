/* Capa do perfil (D91): degradê de 3 cores vizinhas do banco de 20, que avança a cada hora.
   O índice anda de 1 em 1 hora pelo banco (1 a 20 e volta ao 1). */
export function coresDaCapa(data = new Date()): [string, string, string] {
  const horasDesdeEpoca = Math.floor(data.getTime() / 3_600_000);
  const inicio = horasDesdeEpoca % 20; // 0 a 19
  const cor = (i: number) => `var(--disc-${String(((inicio + i) % 20) + 1).padStart(2, "0")})`;
  return [cor(0), cor(1), cor(2)];
}
export const gradienteDaCapa = (data = new Date()) => {
  const [a, b, c] = coresDaCapa(data);
  return `linear-gradient(135deg, ${a}, ${b}, ${c})`;
};
