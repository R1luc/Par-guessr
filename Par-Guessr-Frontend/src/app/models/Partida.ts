export type StatusPartida = 'EM_ANDAMENTO' | 'FINALIZADA';

export interface Partida {
  id: number;
  /** Fixo para todas as partidas; definido pelo back */
  qtdRodadas: number;
  status: StatusPartida;
  pontuacaoTotal: number;
  iniciadaEm: string;
}

export interface ResumoRodada {
  numero: number;
  nomeLocal: string;
  /** Distância do palpite até o local, em metros (null se não houve palpite) */
  distanciaM: number | null;
  dicasUsadas: number;
  pontos: number;
}

export interface ResumoPartida {
  partidaId: number;
  jogadorId: number;
  jogadorNome: string;
  status: StatusPartida;
  pontuacaoTotal: number;
  /** Posição do jogador no ranking (melhor pontuação); null se fora do top 100 */
  posicaoRanking: number | null;
  rodadas: ResumoRodada[];
}

export interface HistoricoItem {
  partidaId: number;
  pontuacaoTotal: number;
  iniciadaEm: string;
  finalizadaEm: string | null;
}
