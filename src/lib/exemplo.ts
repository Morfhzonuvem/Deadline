/* Dados de exemplo para as telas enquanto o banco não existe. Nomes e RAs inventados. */
export const DISCIPLINAS = [
  { id: 1, nome: "Comunicação, Memes e Cultura", cor: 11 },
  { id: 2, nome: "Design de Embalagens", cor: 20 },
  { id: 3, nome: "Design em Projetos Editoriais", cor: 14 },
  { id: 4, nome: "Legislação Autoral e Digital", cor: 5 },
  { id: 5, nome: "Motion Design e Animação Criativa", cor: 9 },
] as const;

export type Status = "a-fazer" | "em-producao" | "entregue" | "atrasada";
export const ROTULO_STATUS: Record<Status, string> = { "a-fazer": "A fazer", "em-producao": "Em produção", entregue: "Entregue", atrasada: "Atrasada" };

export const AULAS_HOJE = [
  { inicio: "19:00", fim: "20:40", disciplina: 2, sala: "Sala 000", professor: "Prof. Nome", agora: true },
  { inicio: "21:00", fim: "22:40", disciplina: 5, sala: "Sala 000", professor: "Prof. Nome", agora: false },
];

/* Semana de exemplo: 7 a 13 de dezembro. */
export const SEMANA = [
  { sigla: "Seg", dia: 7, aulas: [1, 4], entrega: false },
  { sigla: "Ter", dia: 8, aulas: [3, 5], entrega: false },
  { sigla: "Qua", dia: 9, aulas: [2, 5], entrega: false },
  { sigla: "Qui", dia: 10, aulas: [1, 4], entrega: true },
  { sigla: "Sex", dia: 11, aulas: [3, 5], entrega: true },
  { sigla: "Sáb", dia: 12, aulas: [], entrega: false },
  { sigla: "Dom", dia: 13, aulas: [], entrega: false },
];

export const AULAS_POR_DIA: Record<number, { inicio: string; fim: string; disciplina: number; sala: string; professor: string }[]> = {
  7: [{ inicio: "19:00", fim: "20:40", disciplina: 1, sala: "Sala 000", professor: "Prof. Nome" }, { inicio: "21:00", fim: "22:40", disciplina: 4, sala: "Sala 000", professor: "Prof. Nome" }],
  8: [{ inicio: "19:00", fim: "20:40", disciplina: 3, sala: "Sala 000", professor: "Prof. Nome" }, { inicio: "21:00", fim: "22:40", disciplina: 5, sala: "Sala 000", professor: "Prof. Nome" }],
  9: [{ inicio: "19:00", fim: "20:40", disciplina: 2, sala: "Sala 000", professor: "Prof. Nome" }, { inicio: "21:00", fim: "22:40", disciplina: 5, sala: "Sala 000", professor: "Prof. Nome" }],
  10: [{ inicio: "19:00", fim: "20:40", disciplina: 1, sala: "Sala 000", professor: "Prof. Nome" }, { inicio: "21:00", fim: "22:40", disciplina: 4, sala: "Sala 000", professor: "Prof. Nome" }],
  11: [{ inicio: "19:00", fim: "20:40", disciplina: 3, sala: "Sala 000", professor: "Prof. Nome" }, { inicio: "21:00", fim: "22:40", disciplina: 5, sala: "Sala 000", professor: "Prof. Nome" }],
  12: [], 13: [],
};

export const TAREFAS = [
  { id: 1, titulo: "Moodboard da embalagem", disciplina: 2, status: "em-producao" as Status, prazo: "Qui, 10/12", prioridade: "Alta", pessoas: ["AE", "BX"], grupo: true },
  { id: 2, titulo: "Roteiro da animação", disciplina: 5, status: "a-fazer" as Status, prazo: "Sex, 11/12", prioridade: "Média", pessoas: ["AE"], grupo: false },
  { id: 3, titulo: "Briefing editorial", disciplina: 3, status: "atrasada" as Status, prazo: "Ontem", prioridade: "Alta", pessoas: ["CY", "AE"], grupo: true },
  { id: 4, titulo: "Resumo sobre direito autoral", disciplina: 4, status: "entregue" as Status, prazo: "Seg, 07/12", prioridade: "Baixa", pessoas: ["AE"], grupo: false },
  { id: 5, titulo: "Pesquisa de memes da turma", disciplina: 1, status: "a-fazer" as Status, prazo: "Seg, 14/12", prioridade: "Média", pessoas: ["BX"], grupo: true },
];
export const ENTREGAS = TAREFAS.filter((t) => t.status !== "entregue").slice(0, 3);

export const LINKS = [
  { titulo: "Drive da turma", detalhe: "Pasta compartilhada com os arquivos", icone: "pasta" as const },
  { titulo: "Grupo da turma", detalhe: "Conversa no WhatsApp", icone: "mensagem" as const },
];

export const INTEGRANTES = [
  { nome: "Ana Exemplo", ra: "0000000", papel: "Admin", ativo: true, line: { forma: "gato", cor: "#FF4FA3", humor: "feliz" } as const },
  { nome: "Bruno Exemplo", ra: "0000001", papel: "Integrante", ativo: true, line: { forma: "urso", cor: "#A5693A", humor: "parado" } as const },
  { nome: "Carla Exemplo", ra: "0000002", papel: "Integrante", ativo: false, line: { forma: "coelho", cor: "#7B4DFF", humor: "pensando" } as const },
];

export const nomeDisciplina = (id: number) => DISCIPLINAS.find((d) => d.id === id)!;
export const corDisciplina = (id: number) => {
  const n = String(nomeDisciplina(id).cor).padStart(2, "0");
  return { fundo: `var(--disc-${n})`, texto: `var(--disc-${n}-texto)` };
};

export const FUNCOES = [
  { nome: "Pesquisa", pessoas: ["AE"], prazo: "Qua, 09/12", status: "entregue" as Status },
  { nome: "Referências e moodboard", pessoas: ["BX", "CY"], prazo: "Qui, 10/12", status: "em-producao" as Status },
  { nome: "Texto e roteiro", pessoas: ["CY"], prazo: "Qui, 10/12", status: "a-fazer" as Status },
  { nome: "Montagem da apresentação", pessoas: ["AE"], prazo: "Sex, 11/12", status: "a-fazer" as Status },
];

export const NOTAS_COLEGAS = [
  { quem: "Bruno Exemplo", sigla: "BX", texto: "Professor reforçou que o prazo do moodboard não muda. Levar 3 referências impressas.", reacoes: 2 },
  { quem: "Carla Exemplo", sigla: "CY", texto: "Link do material no Drive da turma. Pasta Embalagens, arquivo 04.", reacoes: 0 },
];

export const AVISOS = [
  { id: 1, titulo: "Prazo em 24 horas", texto: "Moodboard da embalagem vence amanhã.", quando: "agora", urgente: true, lido: false },
  { id: 2, titulo: "Tarefa atribuída a você", texto: "Bruno colocou você em Texto e roteiro.", quando: "há 2 h", urgente: false, lido: false },
  { id: 3, titulo: "Mudança de sala", texto: "Design de Embalagens, quarta, agora na Sala 000.", quando: "ontem", urgente: false, lido: true },
  { id: 4, titulo: "Reação na sua anotação", texto: "Carla reagiu à sua nota de Motion Design.", quando: "ontem", urgente: false, lido: true },
];

export const TEMAS = [
  { id: "claro", nome: "Claro" }, { id: "escuro", nome: "Escuro" },
];
export const TEMAS_ESPECIAIS = ["Floral", "Halloween"];

export const ATIVIDADE = [
  { quem: "Ana", acao: "marcou Pesquisa como entregue", quando: "ontem, 21:40" },
  { quem: "Bruno", acao: "adicionou o link do moodboard em Referências", quando: "ontem, 18:05" },
  { quem: "Carla", acao: "comentou em Texto e roteiro", quando: "ontem, 15:12" },
  { quem: "Ana", acao: "criou o trabalho e definiu 4 funções", quando: "há 3 dias" },
];
export const COMENTARIOS_INICIAIS: Record<string, { quem: string; texto: string }[]> = {
  "Referências e moodboard": [{ quem: "Bruno", texto: "Subi 12 referências na pasta. Falta separar por paleta." }],
  "Texto e roteiro": [{ quem: "Carla", texto: "Rascunho do roteiro sai amanhã cedo." }],
};
export const ARQUIVOS: Record<string, { nome: string }[]> = {
  Pesquisa: [{ nome: "Pesquisa de mercado.pdf" }],
  "Referências e moodboard": [{ nome: "Moodboard v1 (Drive)" }],
};
