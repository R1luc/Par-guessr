import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { timer } from 'rxjs';
import { NavbarComponent } from '../navbar-component/navbar-component';
import { CronometroComponent } from '../cronometro-component/cronometro-component';
import { DicasComponent } from '../dicas-component/dicas-component';
import { ImagemLocalComponent } from '../imagem-local-component/imagem-local-component';
import { MapaPalpiteComponent } from '../mapa-palpite-component/mapa-palpite-component';
import { ResultadoRodadaComponent } from '../resultado-rodada-component/resultado-rodada-component';
import { PartidaService } from '../core/services/partida-service';
import { RodadaService } from '../core/services/rodada-service';
import { mensagemApi } from '../core/erros';
import { PontoMapa, Rodada } from '../models/Rodada';
import { ResultadoRodada } from '../models/ResultadoRodada';

/**
 * Sem palpite, o back só aceita fechar a rodada depois do limite + tolerância
 * (config.jogo.toleranciaSeg = 2 s). Esperamos um pouco mais para não tomar 400.
 */
const ESPERA_SEM_PALPITE_MS = 3500;

@Component({
  selector: 'app-partida-component',
  imports: [
    RouterLink,
    NavbarComponent,
    CronometroComponent,
    ImagemLocalComponent,
    DicasComponent,
    MapaPalpiteComponent,
    ResultadoRodadaComponent,
  ],
  templateUrl: './partida-component.html',
  styleUrl: './partida-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PartidaComponent implements OnInit {
  private readonly partidas = inject(PartidaService);
  private readonly rodadas = inject(RodadaService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly partidaId = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  readonly rodada = signal<Rodada | null>(null);
  readonly resultado = signal<ResultadoRodada | null>(null);
  readonly palpite = signal<PontoMapa | null>(null);
  readonly ocupado = signal(false);
  readonly erro = signal('');
  readonly naoEncontrada = signal(false);
  readonly tempoAcabou = signal(false);

  /** Já existe um envio (manual ou por fim de tempo) para a rodada atual. */
  private submetido = false;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.revogar(this.rodada()?.imagemUrl);
      this.revogar(this.resultado()?.imagemOriginalUrl);
    });
  }

  ngOnInit(): void {
    this.carregarRodada();
  }

  carregarRodada(): void {
    this.erro.set('');
    this.naoEncontrada.set(false);
    this.tempoAcabou.set(false);
    this.submetido = false;
    this.ocupado.set(true);
    this.partidas.rodadaAtual(this.partidaId).subscribe({
      next: (rodada) => {
        const rodadaAnterior = this.rodada();
        const resultadoAnterior = this.resultado();
        this.rodada.set(rodada);
        this.resultado.set(null);
        this.palpite.set(null);
        this.ocupado.set(false);
        this.revogar(rodadaAnterior?.imagemUrl);
        this.revogar(resultadoAnterior?.imagemOriginalUrl);
      },
      error: (e: unknown) => {
        const codigo = this.codigoErro(e);
        if (codigo === 'PARTIDA_FINALIZADA') {
          this.irParaResumo();
          return;
        }
        if (codigo === 'NAO_ENCONTRADO') {
          this.naoEncontrada.set(true);
          this.falhar('Esta partida não existe mais.');
          return;
        }
        this.falhar(mensagemApi(e, 'Não foi possível carregar a rodada.'));
      },
    });
  }

  pedirDica(): void {
    const rodada = this.rodada();
    if (!rodada || this.ocupado()) {
      return;
    }
    this.ocupado.set(true);
    this.rodadas.pedirDica(rodada.rodadaId).subscribe({
      next: (estado) => {
        this.rodada.update((r) => (r ? { ...r, ...estado } : r));
        this.revogar(rodada.imagemUrl);
        this.ocupado.set(false);
      },
      error: (e: unknown) => this.falhar(mensagemApi(e, 'Não foi possível pedir a dica.')),
    });
  }

  enviarPalpite(): void {
    const rodada = this.rodada();
    const palpite = this.palpite();
    if (!rodada || !palpite || this.ocupado() || this.submetido) {
      return;
    }
    this.enviar(rodada, palpite);
  }

  /** Chamado pelo cronômetro quando a contagem chega a zero. */
  tempoEsgotado(): void {
    const rodada = this.rodada();
    if (!rodada || this.submetido || this.resultado()) {
      return;
    }
    this.submetido = true;
    this.tempoAcabou.set(true);
    this.ocupado.set(true);

    const palpite = this.palpite();
    if (palpite) {
      this.enviar(rodada, palpite);
    } else {
      timer(ESPERA_SEM_PALPITE_MS)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.enviar(rodada, null));
    }
  }

  proxima(): void {
    if (this.ocupado()) {
      return;
    }
    if (this.resultado()?.ultimaRodada) {
      this.irParaResumo();
    } else {
      this.carregarRodada();
    }
  }

  private enviar(rodada: Rodada, palpite: PontoMapa | null): void {
    this.submetido = true;
    this.ocupado.set(true);
    this.rodadas.enviarPalpite(rodada, palpite).subscribe({
      next: (resultado) => {
        this.resultado.set(resultado);
        this.ocupado.set(false);
      },
      error: (e: unknown) => this.falhar(mensagemApi(e, 'Não foi possível enviar o palpite.')),
    });
  }

  private irParaResumo(): void {
    this.router.navigate(['/partida', this.partidaId, 'resumo']);
  }

  private falhar(mensagem: string): void {
    this.erro.set(mensagem);
    this.ocupado.set(false);
  }

  private revogar(url: string | undefined): void {
    if (url?.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }

  /** Código interno (erro de fluxo) ou NAO_ENCONTRADO quando a API responde 404. */
  private codigoErro(e: unknown): string {
    if (e instanceof HttpErrorResponse) {
      return e.status === 404 ? 'NAO_ENCONTRADO' : '';
    }
    return (e as { erro?: string } | null)?.erro ?? '';
  }
}
