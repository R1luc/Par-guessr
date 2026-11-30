import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_URL } from '../api';
import { HistoricoItem } from '../../models/Partida';

interface HistoricoApi {
  id: number;
  pontuacaoTotal: number;
  iniciadaEm: string;
  finalizadaEm: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class HistoricoService {
  private readonly http = inject(HttpClient);

  /** GET /historico: partidas finalizadas do usuário logado, da mais recente à mais antiga. */
  listar(): Observable<HistoricoItem[]> {
    return this.http.get<HistoricoApi[]>(`${API_URL}/historico`).pipe(
      map((itens) =>
        itens.map((i) => ({
          partidaId: i.id,
          pontuacaoTotal: i.pontuacaoTotal,
          iniciadaEm: i.iniciadaEm,
          finalizadaEm: i.finalizadaEm,
        })),
      ),
    );
  }
}
