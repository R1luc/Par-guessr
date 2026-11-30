import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar-component/navbar-component';
import { HistoricoService } from '../core/services/historico-service';
import { mensagemApi } from '../core/erros';
import { HistoricoItem } from '../models/Partida';

@Component({
  selector: 'app-historico-component',
  imports: [NavbarComponent, RouterLink, DatePipe],
  templateUrl: './historico-component.html',
  styleUrl: './historico-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoricoComponent implements OnInit {
  private readonly historico = inject(HistoricoService);

  readonly itens = signal<HistoricoItem[] | null>(null);
  readonly erro = signal('');

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.erro.set('');
    this.historico.listar().subscribe({
      next: (itens) => this.itens.set(itens),
      error: (e: unknown) => this.erro.set(mensagemApi(e, 'Não foi possível carregar o histórico.')),
    });
  }
}
