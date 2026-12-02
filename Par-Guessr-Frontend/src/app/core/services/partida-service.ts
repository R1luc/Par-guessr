import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, of, switchMap, throwError } from 'rxjs';
import { API_URL } from '../api';
import { RankingService } from './ranking-service';
import { RodadaService } from './rodada-service';
import { Partida, ResumoPartida, StatusPartida } from '../../models/Partida';
import { Rodada } from '../../models/Rodada';

interface DetalhePartidaApi {
  partida: {
    id: number;
    usuarioId: number;
    jogadorNome: string;
    pontuacaoTotal: number;
    status: 'em_andamento' | 'finalizada';
    iniciadaEm: string;
    totalRodadas: number;
  };
  rodadas: {
    numero: number;
    pontos: number | null;
    distanciaM: number | null;
    localNome: string;
    dicasUsadas: number;
  }[];
  rodadaAtual: { id: number; numero: number } | null;
}

const paraStatus = (s: string): StatusPartida => (s === 'finalizada' ? 'FINALIZADA' : 'EM_ANDAMENTO');

@Injectable({
  providedIn: 'root',
})
export class PartidaService {
  private readonly http = inject(HttpClient);
  private readonly rodadas = inject(RodadaService);
  private readonly ranking = inject(RankingService);

  /** POST /partidas: cria a partida (o back já sorteia a rodada 1). */
  iniciar(): Observable<Partida> {
    return this.http
      .post<{ partida: { id: number; totalRodadas: number } }>(`${API_URL}/partidas`, {})
      .pipe(
        map(({ partida }) => ({
          id: partida.id,
          qtdRodadas: partida.totalRodadas,
          status: 'EM_ANDAMENTO' as const,
          pontuacaoTotal: 0,
          iniciadaEm: new Date().toISOString(),
        })),
      );
  }

  /**
   * Devolve a rodada em aberto. Se a anterior já foi respondida e ainda não existe a próxima,
   * cria (POST /partidas/:id/proxima-rodada). Partida finalizada => erro PARTIDA_FINALIZADA.
   */
  rodadaAtual(partidaId: number): Observable<Rodada> {
    return this.http.get<DetalhePartidaApi>(`${API_URL}/partidas/${partidaId}`).pipe(
      switchMap((detalhe) => {
        if (detalhe.partida.status === 'finalizada') {
          return throwError(() => ({ erro: 'PARTIDA_FINALIZADA' }));
        }
        if (detalhe.rodadaAtual) {
          return of(detalhe.rodadaAtual.id);
        }
        return this.http
          .post<{ rodada: { id: number } }>(`${API_URL}/partidas/${partidaId}/proxima-rodada`, {})
          .pipe(map((r) => r.rodada.id));
      }),
      switchMap((rodadaId) => this.rodadas.carregar(rodadaId)),
    );
  }

  resumo(partidaId: number): Observable<ResumoPartida> {
    return this.http.get<DetalhePartidaApi>(`${API_URL}/partidas/${partidaId}`).pipe(
      switchMap((d) => {
        const status = paraStatus(d.partida.status);
        const montar = (posicaoRanking: number | null): ResumoPartida => ({
          partidaId,
          jogadorId: d.partida.usuarioId,
          jogadorNome: d.partida.jogadorNome,
          status,
          pontuacaoTotal: d.partida.pontuacaoTotal,
          posicaoRanking,
          rodadas: d.rodadas.map((r) => ({
            numero: r.numero,
            nomeLocal: r.localNome,
            distanciaM: r.distanciaM === null ? null : Math.round(r.distanciaM),
            dicasUsadas: r.dicasUsadas,
            pontos: r.pontos ?? 0,
          })),
        });
        if (status !== 'FINALIZADA') {
          return of(montar(null));
        }
        return this.ranking.posicaoDoUsuario(d.partida.usuarioId).pipe(map(montar));
      }),
    );
  }
}
