// ============================================================
// GAME DATA - Expedição Matemática RPG
// Design: "Laboratório Científico" - Flat Vetorial com Canvas 2D
// Fonts: Fredoka (títulos) + Nunito (corpo)
// Colors: Verde-menta, azul-céu, estações em cores distintas
// ============================================================

export interface Phase {
  id: number;
  title: string;
  theme: string;
  color: string;
  icon: string;
  story: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  concept: 'MMC' | 'MDC';
}

export const PHASES: Phase[] = [
  {
    id: 1,
    title: "Os Ônibus da Cidade",
    theme: "Transporte Urbano",
    color: "#E53935",
    icon: "🚌",
    story: "Na cidade de Matópolis, dois ônibus partem do terminal central. O ônibus A passa a cada 12 minutos e o ônibus B passa a cada 18 minutos. Eles acabaram de partir juntos.",
    question: "Daqui a quantos minutos os dois ônibus partirão juntos novamente?",
    options: ["24 minutos", "36 minutos", "48 minutos", "54 minutos"],
    correctIndex: 1,
    explanation: "Precisamos encontrar o MMC(12, 18).\n12 = 2² × 3\n18 = 2 × 3²\nMMC = 2² × 3² = 4 × 9 = 36 minutos",
    concept: 'MMC'
  },
  {
    id: 2,
    title: "Os Rolos de Fio",
    theme: "Artesanato",
    color: "#FB8C00",
    icon: "🧵",
    story: "Uma artesã tem dois rolos de fio: um com 40 metros e outro com 60 metros. Ela quer cortar ambos em pedaços iguais, do maior tamanho possível, sem sobrar nada.",
    question: "Qual deve ser o comprimento de cada pedaço?",
    options: ["10 metros", "15 metros", "20 metros", "25 metros"],
    correctIndex: 2,
    explanation: "Precisamos encontrar o MDC(40, 60).\n40 = 2³ × 5\n60 = 2² × 3 × 5\nMDC = 2² × 5 = 20 metros",
    concept: 'MDC'
  },
  {
    id: 3,
    title: "As Lâmpadas Piscantes",
    theme: "Iluminação",
    color: "#FDD835",
    icon: "💡",
    story: "Em uma decoração de festa, uma lâmpada vermelha pisca a cada 4 segundos e uma lâmpada azul pisca a cada 6 segundos. Elas acabaram de piscar juntas.",
    question: "Depois de quantos segundos elas piscarão juntas novamente?",
    options: ["8 segundos", "10 segundos", "12 segundos", "24 segundos"],
    correctIndex: 2,
    explanation: "Precisamos encontrar o MMC(4, 6).\n4 = 2²\n6 = 2 × 3\nMMC = 2² × 3 = 12 segundos",
    concept: 'MMC'
  },
  {
    id: 4,
    title: "As Engrenagens",
    theme: "Mecânica",
    color: "#43A047",
    icon: "⚙️",
    story: "Duas engrenagens estão conectadas. A engrenagem A tem 36 dentes e a engrenagem B tem 48 dentes. Elas começam alinhadas na mesma posição.",
    question: "Quantas voltas a engrenagem A precisa dar para que ambas voltem à posição inicial juntas?",
    options: ["3 voltas", "4 voltas", "6 voltas", "12 voltas"],
    correctIndex: 1,
    explanation: "Precisamos encontrar o MMC(36, 48).\n36 = 2² × 3²\n48 = 2⁴ × 3\nMMC = 2⁴ × 3² = 144 dentes\nVoltas de A = 144 ÷ 36 = 4 voltas",
    concept: 'MMC'
  },
  {
    id: 5,
    title: "As Caixas do Depósito",
    theme: "Logística",
    color: "#1E88E5",
    icon: "📦",
    story: "Um depósito recebeu 120 latas de milho e 84 latas de ervilha. O gerente quer montar caixas com a mesma quantidade de cada tipo, usando o maior número possível de latas por caixa.",
    question: "Quantas latas de cada tipo irão em cada caixa?",
    options: ["6 de cada", "12 de cada", "4 de cada", "8 de cada"],
    correctIndex: 1,
    explanation: "Precisamos encontrar o MDC(120, 84).\n120 = 2³ × 3 × 5\n84 = 2² × 3 × 7\nMDC = 2² × 3 = 12 latas de cada tipo",
    concept: 'MDC'
  },
  {
    id: 6,
    title: "O Jardim Botânico",
    theme: "Natureza",
    color: "#5E35B1",
    icon: "🌿",
    story: "Um jardineiro quer plantar mudas em fileiras iguais. Ele tem 54 mudas de rosa e 72 mudas de margarida. Quer o maior número possível de mudas por fileira, sem misturar os tipos.",
    question: "Quantas mudas de cada tipo ficarão em cada fileira?",
    options: ["9 mudas", "12 mudas", "18 mudas", "6 mudas"],
    correctIndex: 2,
    explanation: "Precisamos encontrar o MDC(54, 72).\n54 = 2 × 3³\n72 = 2³ × 3²\nMDC = 2 × 3² = 18 mudas por fileira",
    concept: 'MDC'
  },
  {
    id: 7,
    title: "As Moedas do Tesouro",
    theme: "Economia",
    color: "#8E24AA",
    icon: "🪙",
    story: "Dois sinos tocam em intervalos diferentes. O primeiro toca a cada 15 minutos e o segundo a cada 20 minutos. Eles acabaram de tocar juntos ao meio-dia.",
    question: "A que horas eles tocarão juntos novamente?",
    options: ["12h30", "12h45", "13h00", "13h30"],
    correctIndex: 2,
    explanation: "Precisamos encontrar o MMC(15, 20).\n15 = 3 × 5\n20 = 2² × 5\nMMC = 2² × 3 × 5 = 60 minutos\n12:00 + 60 min = 13:00",
    concept: 'MMC'
  },
  {
    id: 8,
    title: "O Relatório Final",
    theme: "Conclusão",
    color: "#F9A825",
    icon: "📋",
    story: "Para o relatório final da expedição, o explorador precisa resolver um último desafio. Uma pista tem 90 cm de comprimento e outra tem 126 cm. Ele precisa cortá-las em pedaços iguais do maior tamanho possível.",
    question: "Qual o tamanho de cada pedaço?",
    options: ["9 cm", "14 cm", "18 cm", "21 cm"],
    correctIndex: 2,
    explanation: "Precisamos encontrar o MDC(90, 126).\n90 = 2 × 3² × 5\n126 = 2 × 3² × 7\nMDC = 2 × 3² = 18 cm",
    concept: 'MDC'
  }
];

// Station positions on the map (percentage-based for responsiveness)
// Generate randomized station positions based on shuffled phases
export function getRandomizedStationPositions(): { x: number; y: number }[] {
  const basePositions = [
    { x: 42, y: 18 },  // Position 1 - top area
    { x: 60, y: 14 },  // Position 2 - top right
    { x: 78, y: 32 },  // Position 3 - right
    { x: 78, y: 55 },  // Position 4 - right lower
    { x: 62, y: 72 },  // Position 5 - bottom right
    { x: 42, y: 78 },  // Position 6 - bottom
    { x: 28, y: 60 },  // Position 7 - left lower
    { x: 10, y: 82 },  // Position 8 - bottom left
  ];
  return basePositions;
}

export const STATION_POSITIONS = [
  { x: 42, y: 18 },  // Fase 1 - Red (top area)
  { x: 60, y: 14 },  // Fase 2 - Orange (top right)
  { x: 78, y: 32 },  // Fase 3 - Yellow (right)
  { x: 78, y: 55 },  // Fase 4 - Green (right lower)
  { x: 62, y: 72 },  // Fase 5 - Blue (bottom right)
  { x: 42, y: 78 },  // Fase 6 - Indigo (bottom)
  { x: 28, y: 60 },  // Fase 7 - Violet (left lower)
  { x: 10, y: 82 },  // Fase 8 - Gold (bottom left)
];

export const PLAYER_START = { x: 8, y: 12 };

export function generateCompletionCode(score: number): string {
  const scoreStr = score.toFixed(2);
  let checkSum = 0;
  for (let i = 0; i < scoreStr.length; i++) {
    checkSum += scoreStr.charCodeAt(i);
  }
  const hash = (checkSum % 1000).toString(16).toUpperCase().padStart(4, '0');
  return `EXP-${scoreStr}-${hash}`;
}

export function getPerformanceMessage(score: number): string {
  if (score >= 9) return "Extraordinário! Você é um verdadeiro mestre da Matemática!";
  if (score >= 7) return "Muito bem! Sua expedição foi um grande sucesso!";
  if (score >= 5) return "Bom trabalho! Continue praticando para melhorar!";
  return "Não desista! A prática leva à perfeição. Tente novamente!";
}

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Generate randomized phases for each game session
export function getRandomizedPhases(): Phase[] {
  return shuffleArray(PHASES);
}
