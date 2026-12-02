import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { providersHttpTeste } from '../../../testing/http';
import { API_URL } from '../api';

import { PartidaService } from './partida-service';

describe('PartidaService', () => {
  let service: PartidaService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: providersHttpTeste });
    service = TestBed.inject(PartidaService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('inclui o jogador do resumo e consulta a posição dele no ranking', () => {
    let jogador: { id: number; nome: string } | null = null;
    service.resumo(15).subscribe((resumo) => {
      jogador = { id: resumo.jogadorId, nome: resumo.jogadorNome };
    });

    http.expectOne(`${API_URL}/partidas/15`).flush({
      partida: {
        id: 15,
        usuarioId: 3,
        jogadorNome: 'Ana',
        pontuacaoTotal: 900,
        status: 'finalizada',
        iniciadaEm: '2026-12-01T10:00:00.000Z',
        totalRodadas: 5,
      },
      rodadas: [],
      rodadaAtual: null,
    });

    const ranking = http.expectOne((req) => req.url === `${API_URL}/ranking`);
    expect(ranking.request.params.get('limite')).toBe('100');
    ranking.flush([
      { posicao: 1, usuarioId: 3, nome: 'Ana', melhorPartidaId: 15, melhorPontuacao: 900 },
    ]);

    expect(jogador).toEqual({ id: 3, nome: 'Ana' });
  });
});
