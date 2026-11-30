import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { API_URL } from '../api';
import { coordenadaParaPonto, pontoParaCoordenada } from '../planta-geo';
import { EstadoDicas, PontoMapa, Rodada } from '../../models/Rodada';
import { ResultadoRodada } from '../../models/ResultadoRodada';

interface RodadaApi {
  id: number;
  numero: number;
  totalRodadas: number;
  tempoLimiteSeg: number;
  tempoRestanteSeg: number;
  dicasUsadas: number;
  dicasRestantes: number;
  penalidadeDica?: number;
}

interface DicaApi {
  numero: number;
  penalidade: number;
  dicasRestantes: number;
}

interface PalpiteApi {
  pontos: number;
  distanciaM: number | null;
  tempoEsgotado: boolean;
  dicasUsadas: number;
  local: { nome: string; descricao: string | null; latitude: number; longitude: number };
  pontuacaoTotal: number;
  partidaFinalizada: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class RodadaService {
  private readonly http = inject(HttpClient);

  /** Estado da rodada (GET /rodadas/:id) + imagem borrada (GET /rodadas/:id/imagem). */
  carregar(rodadaId: number): Observable<Rodada> {
    return forkJoin({
      estado: this.http.get<RodadaApi>(`${API_URL}/rodadas/${rodadaId}`),
      imagemUrl: this.imagem(rodadaId),
    }).pipe(
      map(({ estado, imagemUrl }) => ({
        rodadaId: estado.id,
        numero: estado.numero,
        totalRodadas: estado.totalRodadas,
        tempoLimiteSeg: estado.tempoLimiteSeg,
        tempoRestanteSeg: estado.tempoRestanteSeg,
        imagemUrl,
        dicasUsadas: estado.dicasUsadas,
        maxDicas: estado.dicasUsadas + estado.dicasRestantes,
        penalidadeDica: estado.penalidadeDica ?? 0,
      })),
    );
  }

  /**
   * A imagem exige o token, e <img src> não envia cabeçalhos: por isso baixamos como blob
   * (o interceptor injeta o JWT) e usamos um object URL. Quem usa deve chamar
   * URL.revokeObjectURL quando não precisar mais.
   */
  imagem(rodadaId: number): Observable<string> {
    return this.http
      .get(`${API_URL}/rodadas/${rodadaId}/imagem`, { responseType: 'blob' })
      .pipe(map((blob) => URL.createObjectURL(blob)));
  }

  pedirDica(rodadaId: number): Observable<EstadoDicas> {
    return this.http.post<DicaApi>(`${API_URL}/rodadas/${rodadaId}/dica`, {}).pipe(
      switchMap((dica) =>
        this.imagem(rodadaId).pipe(
          map((imagemUrl) => ({
            imagemUrl,
            dicasUsadas: dica.numero,
            maxDicas: dica.numero + dica.dicasRestantes,
          })),
        ),
      ),
    );
  }

  /** Com `palpite` nulo (tempo esgotado), o back fecha a rodada com 0 ponto. */
  enviarPalpite(rodada: Rodada, palpite: PontoMapa | null): Observable<ResultadoRodada> {
    const corpo = palpite ? pontoParaCoordenada(palpite) : {};
    return this.http.post<PalpiteApi>(`${API_URL}/rodadas/${rodada.rodadaId}/palpite`, corpo).pipe(
      switchMap((res) =>
        this.imagem(rodada.rodadaId).pipe(
          catchError(() => of('')),
          map((imagemOriginalUrl) => ({
            rodadaId: rodada.rodadaId,
            numero: rodada.numero,
            nomeLocal: res.local.nome,
            descricaoLocal: res.local.descricao ?? null,
            imagemOriginalUrl,
            palpite,
            resposta: coordenadaParaPonto({
              latitude: res.local.latitude,
              longitude: res.local.longitude,
            }),
            distanciaM: res.distanciaM === null ? null : Math.round(res.distanciaM),
            dicasUsadas: res.dicasUsadas,
            penalidadeTotal: res.dicasUsadas * rodada.penalidadeDica,
            pontos: res.pontos,
            pontuacaoTotal: res.pontuacaoTotal,
            tempoEsgotado: res.tempoEsgotado,
            ultimaRodada: res.partidaFinalizada,
          })),
        ),
      ),
    );
  }
}
