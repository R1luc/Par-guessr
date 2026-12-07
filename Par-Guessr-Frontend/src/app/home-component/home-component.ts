import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar-component/navbar-component';
import { mensagemApi } from '../core/erros';
import { RankingService } from '../core/services/ranking-service';
import { RankingItem } from '../models/RankingItem';

@Component({
  selector: 'app-home-component',
  imports: [NavbarComponent, RouterLink],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private readonly ranking = inject(RankingService);

  readonly itensRanking = signal<RankingItem[] | null>(null);
  readonly erroRanking = signal('');

  ngOnInit(): void {
    this.carregarRanking();
  }

  carregarRanking(): void {
    this.erroRanking.set('');
    this.itensRanking.set(null);
    this.ranking.listar(5).subscribe({
      next: (itens) => this.itensRanking.set(itens),
      error: (e: unknown) =>
        this.erroRanking.set(mensagemApi(e, 'Não foi possível carregar o ranking.')),
    });
  }
}
