/* "Line": personagem do usuário, foto de perfil do sistema (D104, D107).
   Duas cores: uma personalizável (currentColor) e detalhes fixos que ajudam a identificar o animal. */
export const FORMAS = ["macaco", "coelho", "rato", "gato", "morcego", "guaxinim", "cachorro", "trex", "caveira", "fantasma", "estrela", "cavalo", "sapo", "urso", "peixe", "cobra"] as const;
export type Forma = (typeof FORMAS)[number];
export const NOME_FORMA: Record<Forma, string> = { macaco: "Macaco", coelho: "Coelho", rato: "Rato", gato: "Gato", morcego: "Morcego", guaxinim: "Guaxinim", cachorro: "Cachorro", trex: "T-rex", caveira: "Caveira", fantasma: "Fantasma", estrela: "Estrela", cavalo: "Cavalo", sapo: "Sapo", urso: "Urso", peixe: "Peixe", cobra: "Cobra" };
export const HUMORES = ["parado", "feliz", "pensando"] as const;
export type Humor = (typeof HUMORES)[number];
export const CORES_LINE = ["#F5F0E4", "#A5693A", "#EF3B3B", "#FF7A1A", "#FFC21A", "#2DBE6C", "#18B7A0", "#2F7BFF", "#7B4DFF", "#C94BE0", "#FF4FA3", "#6F6A63"];
export type EstadoLine = { forma: Forma; cor: string; humor: Humor };
export const LINE_PADRAO: EstadoLine = { forma: "gato", cor: "#FF4FA3", humor: "parado" };

const CR = "#F6EFE0", RO = "#F4A6B5", ES = "#3B2F2A", VM = "#E5484D", BR = "#FFFFFF", ROXO = "#4B3F57";
const TINTA = "#1B1814";

/* olhos: posições, cor e tamanho */
const OLHOS: Record<Forma, { p: [number, number][]; cor?: string; e?: number }> = {
  macaco: { p: [[41, 52], [59, 52]] }, coelho: { p: [[38, 56], [62, 56]] }, rato: { p: [[38, 54], [62, 54]] }, gato: { p: [[36, 52], [64, 52]] },
  morcego: { p: [[43, 46], [57, 46]], cor: CR, e: 0.8 }, guaxinim: { p: [[36, 53], [64, 53]], cor: CR, e: 0.85 }, cachorro: { p: [[38, 48], [62, 48]] },
  trex: { p: [[72, 26]], e: 0.9 }, caveira: { p: [[36, 48], [64, 48]], cor: CR, e: 0.85 }, fantasma: { p: [[38, 44], [62, 44]] }, estrela: { p: [[41, 50], [59, 50]] },
  cavalo: { p: [[38, 48], [62, 48]] }, sapo: { p: [[30, 31], [70, 31]], e: 0.9 }, urso: { p: [[37, 48], [63, 48]] }, peixe: { p: [[26, 44]], e: 0.9 }, cobra: { p: [[43, 15], [57, 15]], e: 0.85 },
};

function Corpo({ forma }: { forma: Forma }) {
  switch (forma) {
    case "macaco": return <><circle cx="16" cy="52" r="11" /><circle cx="84" cy="52" r="11" /><circle cx="16" cy="52" r="5" fill={RO} /><circle cx="84" cy="52" r="5" fill={RO} /><circle cx="50" cy="48" r="33" /><path d="M30 50Q30 38 42 40Q50 44 58 40Q70 38 70 50Q72 72 50 74Q28 72 30 50Z" fill={CR} /><circle cx="47" cy="64" r="1.8" fill={ES} /><circle cx="53" cy="64" r="1.8" fill={ES} /></>;
    case "coelho": return <><rect x="27" y="3" width="14" height="44" rx="7" /><rect x="59" y="3" width="14" height="44" rx="7" /><rect x="30" y="10" width="8" height="30" rx="4" fill={RO} /><rect x="62" y="10" width="8" height="30" rx="4" fill={RO} /><path d="M16 64Q16 36 50 36Q84 36 84 64Q84 90 50 90Q16 90 16 64Z" /><ellipse cx="50" cy="73" rx="15" ry="10" fill={CR} /><circle cx="50" cy="66" r="3.5" fill={RO} /></>;
    case "rato": return <><circle cx="22" cy="28" r="16" /><circle cx="78" cy="28" r="16" /><circle cx="22" cy="28" r="9" fill={RO} /><circle cx="78" cy="28" r="9" fill={RO} /><path d="M82 80Q98 78 94 60" fill="none" stroke={RO} strokeWidth="5" strokeLinecap="round" /><path d="M16 60Q16 30 50 30Q84 30 84 60Q84 90 50 90Q16 90 16 60Z" /><ellipse cx="50" cy="74" rx="15" ry="11" fill={CR} /><circle cx="50" cy="66" r="4" fill={RO} /><path d="M30 72L18 70M30 76L18 79M70 72L82 70M70 76L82 79" stroke={ES} strokeWidth="1.5" strokeLinecap="round" /></>;
    case "gato": return <><path d="M18 30L26 8L42 24Q50 22 58 24L74 8L82 30Q88 40 86 58Q84 84 62 90L38 90Q16 84 14 58Q12 40 18 30Z" /><path d="M26 15L35 27L24 30Z" fill={RO} /><path d="M74 15L65 27L76 30Z" fill={RO} /><ellipse cx="50" cy="72" rx="14" ry="10" fill={CR} /><path d="M46 64L54 64L50 69Z" fill={RO} /><path d="M32 70L16 66M32 75L16 78M68 70L84 66M68 75L84 78" stroke={ES} strokeWidth="1.5" strokeLinecap="round" /></>;
    case "morcego": return <><g><path d="M34 46Q14 28 2 38Q10 44 8 58Q18 54 22 68Q30 60 36 66Q40 58 38 48Z" /></g><g transform="translate(100 0) scale(-1 1)"><path d="M34 46Q14 28 2 38Q10 44 8 58Q18 54 22 68Q30 60 36 66Q40 58 38 48Z" /></g><path d="M36 38L38 16L48 32Z" fill={ROXO} /><path d="M64 38L62 16L52 32Z" fill={ROXO} /><circle cx="50" cy="52" r="19" fill={ROXO} /><path d="M44 62L46 69L48 62M52 62L54 69L56 62" fill={BR} /></>;
    case "guaxinim": return <><circle cx="22" cy="28" r="12" /><circle cx="78" cy="28" r="12" /><circle cx="22" cy="28" r="6" fill={ES} /><circle cx="78" cy="28" r="6" fill={ES} /><ellipse cx="50" cy="56" rx="37" ry="33" /><path d="M14 52Q30 40 50 48Q70 40 86 52Q82 70 62 63Q50 58 38 63Q18 70 14 52Z" fill={ES} /><ellipse cx="50" cy="75" rx="14" ry="10" fill={BR} /><circle cx="50" cy="69" r="4" fill={ES} /></>;
    case "cachorro": return <><path d="M20 44Q20 18 50 18Q80 18 80 44L80 62Q80 90 50 90Q20 90 20 62Z" /><path d="M20 24Q2 30 6 58Q8 68 20 62L24 30Z" fill={ES} /><path d="M80 24Q98 30 94 58Q92 68 80 62L76 30Z" fill={ES} /><ellipse cx="50" cy="74" rx="17" ry="13" fill={CR} /><ellipse cx="50" cy="66" rx="6.5" ry="4.5" fill={ES} /></>;
    case "trex": return <><path d="M4 86Q18 72 26 64Q22 40 38 32Q40 12 62 10L84 10Q99 12 99 30L99 40L62 42Q54 46 56 62Q58 80 66 92L48 92Q46 82 44 78Q30 84 4 86Z" /><path d="M56 62Q58 80 66 92L52 92Q50 80 48 72Z" fill={CR} /><path d="M54 60L66 64L58 70" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M66 40L70 40L68 48ZM74 40L78 40L76 48ZM82 40L86 40L84 48ZM90 40L94 40L92 48Z" fill={BR} /><circle cx="94" cy="20" r="1.6" fill={ES} /></>;
    case "caveira": return <><path d="M18 46Q18 10 50 10Q82 10 82 46Q82 60 72 66L72 86L28 86L28 66Q18 60 18 46Z" /><ellipse cx="36" cy="46" rx="11" ry="13" fill={ES} /><ellipse cx="64" cy="46" rx="11" ry="13" fill={ES} /><path d="M50 56L44 68L56 68Z" fill={ES} /><path d="M38 74L38 86M46 74L46 86M54 74L54 86M62 74L62 86" stroke={ES} strokeWidth="3" strokeLinecap="round" /></>;
    case "fantasma": return <><path d="M14 92L14 44Q14 8 50 8Q86 8 86 44L86 92L72 82L60 92L48 82L36 92L28 84Z" /><circle cx="28" cy="58" r="6" fill={RO} opacity=".9" /><circle cx="72" cy="58" r="6" fill={RO} opacity=".9" /><ellipse cx="50" cy="62" rx="5" ry="6.5" fill={ES} /></>;
    case "estrela": return <><path d="M50 4L63 35L96 38L71 59L79 92L50 74L21 92L29 59L4 38L37 35Z" /><circle cx="36" cy="60" r="4.5" fill={RO} /><circle cx="64" cy="60" r="4.5" fill={RO} /><path d="M45 62Q50 68 55 62" fill="none" stroke={ES} strokeWidth="2.5" strokeLinecap="round" /></>;
    case "cavalo": return <><path d="M32 6L40 24Q50 20 60 24L68 6L74 30Q76 48 68 64L68 82Q68 94 50 94Q32 94 32 82L32 64Q24 48 26 30Z" /><path d="M42 22Q50 8 58 22L55 40Q50 32 45 40Z" fill={ES} /><ellipse cx="50" cy="80" rx="14" ry="11" fill={CR} /><circle cx="45" cy="80" r="2.2" fill={ES} /><circle cx="55" cy="80" r="2.2" fill={ES} /></>;
    case "sapo": return <><circle cx="30" cy="30" r="17" /><circle cx="70" cy="30" r="17" /><ellipse cx="50" cy="62" rx="42" ry="30" /><circle cx="30" cy="30" r="11" fill={CR} /><circle cx="70" cy="30" r="11" fill={CR} /><path d="M20 66Q50 86 80 66" fill="none" stroke={ES} strokeWidth="3" strokeLinecap="round" /><circle cx="18" cy="70" r="5" fill={RO} opacity=".9" /><circle cx="82" cy="70" r="5" fill={RO} opacity=".9" /></>;
    case "urso": return <><circle cx="24" cy="24" r="14" /><circle cx="76" cy="24" r="14" /><circle cx="24" cy="24" r="7" fill={CR} /><circle cx="76" cy="24" r="7" fill={CR} /><circle cx="50" cy="54" r="37" /><ellipse cx="50" cy="68" rx="17" ry="13" fill={CR} /><ellipse cx="50" cy="61" rx="6.5" ry="4.5" fill={ES} /></>;
    case "peixe": return <><path d="M76 50L98 28L98 72Z" /><ellipse cx="46" cy="50" rx="36" ry="26" /><path d="M38 26Q48 10 62 26Z" fill={RO} /><path d="M14 54Q46 82 78 56Q46 68 14 54Z" fill={CR} /><path d="M34 38Q28 50 34 62" fill="none" stroke={ES} strokeWidth="2.5" strokeLinecap="round" /><path d="M14 56Q20 60 26 58" fill="none" stroke={ES} strokeWidth="2" strokeLinecap="round" /></>;
    case "cobra": return <><path d="M14 88Q40 94 70 86Q92 78 70 66Q40 56 30 46Q24 32 44 24" fill="none" stroke="currentColor" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 88Q40 94 70 86Q92 78 70 66Q40 56 30 46Q24 32 44 24" fill="none" stroke={CR} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 11" opacity=".9" /><ellipse cx="50" cy="18" rx="19" ry="14" /><path d="M50 31L50 40M50 40L45 46M50 40L55 46" stroke={VM} strokeWidth="2.5" strokeLinecap="round" fill="none" /></>;
  }
}

export function Line({ forma, cor, humor, tamanho = 96, animado = false }: EstadoLine & { tamanho?: number; animado?: boolean }) {
  const o = OLHOS[forma];
  const tinta = o.cor ?? TINTA;
  const k = o.e ?? 1;
  const olho = ([x, y]: [number, number], i: number) => {
    if (humor === "feliz") return <path key={i} d={`M${x - 6 * k} ${y + 3} Q${x} ${y - 5 * k} ${x + 6 * k} ${y + 3}`} fill="none" stroke={tinta} strokeWidth="4" strokeLinecap="round" />;
    if (humor === "pensando") {
      // 🤨 uma sobrancelha levantada, outra baixa e olhar de lado
      const levantada = i === 0;
      return (
        <g key={i}>
          <ellipse cx={x + 2} cy={y + (levantada ? 0 : 1.5)} rx={4.5 * k} ry={(levantada ? 6.5 : 3.6) * k} fill={tinta} />
          {levantada
            ? <path d={`M${x - 7 * k} ${y - 9 * k} Q${x} ${y - 17 * k} ${x + 8 * k} ${y - 11 * k}`} fill="none" stroke={tinta} strokeWidth="3.2" strokeLinecap="round" />
            : <path d={`M${x - 7 * k} ${y - 7 * k} L${x + 8 * k} ${y - 4.5 * k}`} fill="none" stroke={tinta} strokeWidth="3.2" strokeLinecap="round" />}
        </g>
      );
    }
    return <ellipse key={i} cx={x} cy={y} rx={4.5 * k} ry={7 * k} fill={tinta} />;
  };
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 100 100" role="img" aria-label={`Seu line: ${NOME_FORMA[forma]}`} className={animado ? "line-pula" : undefined} style={{ color: cor, overflow: "visible" }}>
      <g fill="currentColor">{Corpo({ forma })}</g>
      {o.p.map(olho)}
    </svg>
  );
}

const CHAVE = "deadline-line";
export function lerLine(): EstadoLine {
  try { const v = localStorage.getItem(CHAVE); if (v) { const e = { ...LINE_PADRAO, ...JSON.parse(v) }; if (!FORMAS.includes(e.forma)) e.forma = LINE_PADRAO.forma; return e; } } catch {}
  return LINE_PADRAO;
}
export function salvarLine(e: EstadoLine) { try { localStorage.setItem(CHAVE, JSON.stringify(e)); window.dispatchEvent(new Event("line-mudou")); } catch {} }
