import { PontoMapa } from '../models/Rodada';

/**
 * O front trabalha com posições normalizadas na planta (x, y de 0 a 1, origem no canto
 * superior esquerdo), mas o back guarda e compara latitude/longitude reais (Haversine).
 * Este arquivo faz a conversão nos dois sentidos.
 *
 * CALIBRAÇÃO (obrigatória): escolha dois pontos BEM afastados do campus (ex.: um no canto
 * noroeste e outro no sudeste) e informe, para cada um:
 *   - a posição na planta:  x = pixelX / 1520  e  y = pixelY / 920
 *   - a latitude/longitude real (clique com o botão direito no Google Maps e copie).
 * Isso assume que a planta está com o norte para cima.
 * Os locais cadastrados no banco devem usar a MESMA calibração (veja o README da integração).
 */
export interface Coordenada {
  latitude: number;
  longitude: number;
}

interface Referencia {
  ponto: PontoMapa;
  geo: Coordenada;
}

const REF_A: Referencia = {
  ponto: { x: 910 / 1520, y: 140 / 920 },
  geo: { latitude: -5.938238745699548, longitude: -35.266311834379074 },
};
const REF_B: Referencia = {
  ponto: { x: 245 / 1520, y: 750 / 920 },
  geo: { latitude: -5.939184430428808, longitude: -35.26753953299569 },
};

function validarCalibracao(): void {
  if (
    REF_A.geo.latitude === REF_B.geo.latitude ||
    REF_A.geo.longitude === REF_B.geo.longitude ||
    REF_A.ponto.x === REF_B.ponto.x ||
    REF_A.ponto.y === REF_B.ponto.y
  ) {
    throw new Error('Calibre REF_A e REF_B em src/app/core/planta-geo.ts antes de jogar.');
  }
}

const limitar = (v: number): number => Math.min(1, Math.max(0, v));

export function pontoParaCoordenada(p: PontoMapa): Coordenada {
  validarCalibracao();
  const { ponto: a, geo: ga } = REF_A;
  const { ponto: b, geo: gb } = REF_B;
  return {
    latitude: ga.latitude + ((p.y - a.y) * (gb.latitude - ga.latitude)) / (b.y - a.y),
    longitude: ga.longitude + ((p.x - a.x) * (gb.longitude - ga.longitude)) / (b.x - a.x),
  };
}

export function coordenadaParaPonto(c: Coordenada): PontoMapa {
  validarCalibracao();
  const { ponto: a, geo: ga } = REF_A;
  const { ponto: b, geo: gb } = REF_B;
  return {
    x: limitar(a.x + ((c.longitude - ga.longitude) * (b.x - a.x)) / (gb.longitude - ga.longitude)),
    y: limitar(a.y + ((c.latitude - ga.latitude) * (b.y - a.y)) / (gb.latitude - ga.latitude)),
  };
}
