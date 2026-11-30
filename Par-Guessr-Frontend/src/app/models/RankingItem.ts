export type PeriodoRanking = 'geral' | 'semana';

export interface RankingItem {
  posicao: number;
  usuarioId: number;
  nome: string;
  melhorPontuacao: number;
  partidas: number;
}
