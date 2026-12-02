import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar-component/navbar-component';
import { Auth } from '../core/services/auth';
import { RankingService } from '../core/services/ranking-service';
import { mensagemApi } from '../core/erros';
import { RankingItem } from '../models/RankingItem';

@Component({
  selector: 'app-ranking-component',
  imports: [NavbarComponent, RouterLink],
  templateUrl: './ranking-component.html',
  styleUrl: './ranking-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RankingComponent implements OnInit {
  private readonly ranking = inject(RankingService);
  readonly auth = inject(Auth);

  readonly itens = signal<RankingItem[] | null>(null);
  readonly erro = signal('');
  readonly busca = signal('');

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.erro.set('');
    this.itens.set(null);
    const termo = this.busca().trim();
    this.ranking.listar(termo ? 100 : 20, termo).subscribe({
      next: (itens) => this.itens.set(itens),
      error: (e: unknown) => this.erro.set(mensagemApi(e, 'Não foi possível carregar o ranking.')),
    });
  }

  buscar(event: SubmitEvent): void {
    event.preventDefault();
    this.carregar();
  }

  limparBusca(campo: HTMLInputElement): void {
    campo.value = '';
    this.busca.set('');
    this.carregar();
  }
}
