import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { PartidaService } from '../core/services/partida-service';
import { providersHttpTeste } from '../../testing/http';

import { ResultadoPartidaComponent } from './resultado-partida-component';

describe('ResultadoPartidaComponent', () => {
  let component: ResultadoPartidaComponent;
  let fixture: ComponentFixture<ResultadoPartidaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultadoPartidaComponent],
      providers: [
        provideRouter([]),
        ...providersHttpTeste,
        {
          provide: PartidaService,
          useValue: {
            resumo: () =>
              of({
                partidaId: 12,
                jogadorId: 2,
                jogadorNome: 'Outro jogador',
                status: 'FINALIZADA',
                pontuacaoTotal: 900,
                posicaoRanking: 3,
                rodadas: [],
              }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultadoPartidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('mostra apenas a opção de voltar no resumo de outro jogador', () => {
    const main = fixture.nativeElement.querySelector('main') as HTMLElement;

    expect(main.textContent).toContain('Outro jogador');
    expect(main.textContent).toContain('Voltar');
    expect(main.textContent).not.toContain('Jogar novamente');
    expect(main.textContent).not.toContain('Ver ranking');
    expect(main.querySelector('button')).toBeNull();
  });
});
