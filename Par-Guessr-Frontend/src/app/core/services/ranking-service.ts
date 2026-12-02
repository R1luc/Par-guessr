import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { API_URL } from '../api';
import { RankingItem } from '../../models/RankingItem';

interface RankingApi {
  posicao: number;
  usuarioId: number;
  nome: string;
  melhorPartidaId: number;
  melhorPontuacao: number;
}

@Injectable({
  providedIn: 'root',
})
export class RankingService {
  private readonly http = inject(HttpClient);

  /** GET /ranking: um item por usuário, com a melhor pontuação dele. */
  listar(limite = 20, busca = ''): Observable<RankingItem[]> {
    const termo = busca.trim();
    let params = new HttpParams().set('limite', limite);
    if (termo) {
      params = params.set('busca', termo);
    }
    return this.http.get<RankingApi[]>(`${API_URL}/ranking`, { params }).pipe(
      map((itens) =>
        itens.map((i) => ({
          posicao: i.posicao,
          usuarioId: i.usuarioId,
          nome: i.nome,
          melhorPartidaId: i.melhorPartidaId,
          melhorPontuacao: i.melhorPontuacao,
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
