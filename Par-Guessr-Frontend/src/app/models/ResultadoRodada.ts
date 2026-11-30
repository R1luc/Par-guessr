import { PontoMapa } from './Rodada';

export interface ResultadoRodada {
  rodadaId: number;
  numero: number;
  nomeLocal: string;
  descricaoLocal: string | null;
  /** Object URL da foto nítida; vazio se não foi possível carregar */
  imagemOriginalUrl: string;
  /** null quando o tempo acabou sem palpite */
  palpite: PontoMapa | null;
  resposta: PontoMapa;
  /** Distância em metros entre o palpite e o local (null sem palpite) */
  distanciaM: number | null;
  dicasUsadas: number;
  /** Total descontado pelas dicas */
  penalidadeTotal: number;
  pontos: number;
  pontuacaoTotal: number;
  tempoEsgotado: boolean;
  ultimaRodada: boolean;
}
