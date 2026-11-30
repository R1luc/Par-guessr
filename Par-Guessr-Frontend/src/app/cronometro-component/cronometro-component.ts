import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from '@angular/core';

/**
 * Contagem regressiva só de exibição: quem valida o tempo é o servidor.
 * Emite `esgotado` uma vez quando chega a zero. Troque `chave` (ex.: id da rodada)
 * para reiniciar a contagem mesmo que `segundos` seja igual ao anterior.
 */
@Component({
  selector: 'app-cronometro-component',
  imports: [],
  templateUrl: './cronometro-component.html',
  styleUrl: './cronometro-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CronometroComponent {
  readonly chave = input<unknown>(null);
  readonly segundos = input(0);
  readonly esgotado = output<void>();

  readonly restante = signal(0);
  readonly texto = computed(() => {
    const total = this.restante();
    const minutos = Math.floor(total / 60);
    const segundos = total % 60;
    return `${minutos}:${String(segundos).padStart(2, '0')}`;
  });
  readonly urgente = computed(() => this.restante() <= 10);

  constructor() {
    effect((onCleanup) => {
      this.chave();
      const total = Math.max(0, this.segundos());
      this.restante.set(Math.ceil(total));

      const fim = Date.now() + total * 1000;
      const id = setInterval(() => {
        const falta = Math.max(0, Math.ceil((fim - Date.now()) / 1000));
        this.restante.set(falta);
        if (falta <= 0) {
          clearInterval(id);
          this.esgotado.emit();
        }
      }, 250);
      onCleanup(() => clearInterval(id));
    });
  }
}
