import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { API_URL } from '../api';
import { RankingItem } from '../../models/RankingItem';

interface RankingApi {
  posicao: number;
  usuarioId: number;
  nome: string;
  melhorPontuacao: number;
  partidasJogadas: number;
}

@Injectable({
  providedIn: 'root',
})
export class RankingService {
  private readonly http = inject(HttpClient);

  /** GET /ranking: um item por usuário, com a melhor pontuação dele. */
  listar(limite = 20): Observable<RankingItem[]> {
    return this.http.get<RankingApi[]>(`${API_URL}/ranking`, { params: { limite } }).pipe(
      map((itens) =>
        itens.map((i) => ({
          posicao: i.posicao,
          usuarioId: i.usuarioId,
          nome: i.nome,
          melhorPontuacao: i.melhorPontuacao,
          partidas: i.partidasJogadas,
        })),
      ),
    );
  }

  /** Posição do usuário no top 100 (null se não aparecer ou se a consulta falhar). */
  posicaoDoUsuario(usuarioId: number | undefined): Observable<number | null> {
    if (usuarioId === undefined) {
      return of(null);
    }
    return this.listar(100).pipe(
      map((itens) => itens.find((i) => i.usuarioId === usuarioId)?.posicao ?? null),
      catchError(() => of(null)),
    );
  }
}
