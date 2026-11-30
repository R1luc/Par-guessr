import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-dicas-component',
  imports: [],
  templateUrl: './dicas-component.html',
  styleUrl: './dicas-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DicasComponent {
  readonly dicasUsadas = input(0);
  readonly maxDicas = input(0);
  /** Pontos descontados por dica (0 = não informado) */
  readonly penalidade = input(0);
  readonly desabilitado = input(false);

  readonly pedir = output<void>();

  readonly restantes = computed(() => Math.max(0, this.maxDicas() - this.dicasUsadas()));
  readonly descontoAcumulado = computed(() => this.dicasUsadas() * this.penalidade());
}
