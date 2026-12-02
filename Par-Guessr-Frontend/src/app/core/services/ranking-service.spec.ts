import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { providersHttpTeste } from '../../../testing/http';
import { API_URL } from '../api';
import { RankingItem } from '../../models/RankingItem';

import { RankingService } from './ranking-service';

describe('RankingService', () => {
  let service: RankingService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: providersHttpTeste });
    service = TestBed.inject(RankingService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('converte a resposta da API', () => {
    let itens: RankingItem[] = [];
    service.listar(10, ' Ana ').subscribe((lista) => (itens = lista));

    const req = http.expectOne((r) => r.url === `${API_URL}/ranking`);
    expect(req.request.params.get('limite')).toBe('10');
    expect(req.request.params.get('busca')).toBe('Ana');
    req.flush([
      { posicao: 1, usuarioId: 3, nome: 'Ana', melhorPartidaId: 12, melhorPontuacao: 900 },
    ]);

    expect(itens).toEqual([
      { posicao: 1, usuarioId: 3, nome: 'Ana', melhorPartidaId: 12, melhorPontuacao: 900 },
    ]);
  });
});
