/** Estado da imagem e das dicas em uma rodada. Nunca contém a resposta. */
export interface EstadoDicas {
  /** Object URL (blob:) da imagem borrada, já com os quadrados revelados pelas dicas */
  imagemUrl: string;
  dicasUsadas: number;
  maxDicas: number;
}

export interface Rodada extends EstadoDicas {
  rodadaId: number;
  numero: number;
  totalRodadas: number;
  tempoLimiteSeg: number;
  /** Tempo que faltava quando a rodada foi carregada (o back é quem manda no relógio) */
  tempoRestanteSeg: number;
  /** Pontos descontados por dica (0 se o back não informar) */
  penalidadeDica: number;
}

/** Posição na planta, normalizada de 0 a 1 (origem: canto superior esquerdo). */
export interface PontoMapa {
  x: number;
  y: number;
}

export const DIMENSOES_PLANTA = { largura: 1520, altura: 920 } as const;

export type PalpiteRequest = PontoMapa;
