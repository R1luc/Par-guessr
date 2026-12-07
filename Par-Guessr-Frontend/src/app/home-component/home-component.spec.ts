import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { providersHttpTeste } from '../../testing/http';

import { HomeComponent } from './home-component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([]), ...providersHttpTeste],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should create', () => {
    fixture.detectChanges();
    http.expectOne((request) => request.url.endsWith('/ranking')).flush([]);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows the play link and the top ranking players', () => {
    fixture.detectChanges();
    http.expectOne((request) => request.url.endsWith('/ranking')).flush([
      {
        posicao: 1,
        usuarioId: 7,
        nome: 'Jogador Teste',
        melhorPartidaId: 12,
        melhorPontuacao: 850,
      },
    ]);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('a[routerLink="/jogar"]')).toBeTruthy();
    expect(element.textContent).toContain('Jogador Teste');
    expect(element.textContent).toContain('850');
  });
});
