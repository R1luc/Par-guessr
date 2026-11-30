import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NavbarComponent } from '../navbar-component/navbar-component';
import { Auth } from '../core/services/auth';
import { HistoricoService } from '../core/services/historico-service';
import { mensagemApi } from '../core/erros';

const TAMANHO_MAX_FOTO = 300 * 1024;

@Component({
  selector: 'app-perfil-component',
  imports: [NavbarComponent, ReactiveFormsModule],
  templateUrl: './perfil-component.html',
  styleUrl: './perfil-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerfilComponent implements OnInit {
  readonly auth = inject(Auth);
  private readonly historico = inject(HistoricoService);

  readonly profileForm = new FormGroup({
    nick: new FormControl(this.auth.user()?.nome ?? '', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });
  readonly passwordForm = new FormGroup({
    currentPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    newPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)],
    }),
  });

  readonly showPasswordForm = signal(false);
  readonly editingNick = signal(false);
  readonly message = signal('');
  readonly errorMessage = signal('');
  readonly estatisticas = signal<{ partidas: number; pontuacaoRecorde: number } | null>(null);

  ngOnInit(): void {
    this.historico.listar().subscribe({
      next: (itens) =>
        this.estatisticas.set({
          partidas: itens.length,
          pontuacaoRecorde: itens.reduce((melhor, i) => Math.max(melhor, i.pontuacaoTotal), 0),
        }),
      error: () => this.estatisticas.set(null),
    });
  }

  updateProfile(): void {
    if (this.profileForm.invalid) {
      return;
    }
    this.auth.atualizarNome(this.profileForm.controls.nick.value).subscribe({
      next: () => {
        this.mostrarSucesso('Perfil atualizado.');
        this.editingNick.set(false);
      },
      error: (e: unknown) =>
        this.mostrarErro(mensagemApi(e, 'Não foi possível atualizar o perfil.')),
    });
  }

  cancelNickEdit(): void {
    this.profileForm.controls.nick.setValue(this.auth.user()?.nome ?? '');
    this.editingNick.set(false);
  }

  changePassword(): void {
    if (this.passwordForm.invalid) {
      return;
    }
    const { currentPassword, newPassword } = this.passwordForm.getRawValue();
    this.auth.alterarSenha(currentPassword, newPassword).subscribe({
      next: () => {
        this.passwordForm.reset();
        this.showPasswordForm.set(false);
        this.mostrarSucesso('Senha alterada.');
      },
      error: (e: unknown) => this.mostrarErro(mensagemApi(e, 'Não foi possível alterar a senha.')),
    });
  }

  changePhoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    if (file.size > TAMANHO_MAX_FOTO) {
      this.mostrarErro('A foto deve ter até 300 KB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        return;
      }
      if (this.auth.atualizarFoto(reader.result)) {
        this.mostrarSucesso('Foto atualizada (salva apenas neste navegador).');
      } else {
        this.mostrarErro('Não foi possível salvar a foto.');
      }
    };
    reader.readAsDataURL(file);
  }

  private mostrarSucesso(texto: string): void {
    this.message.set(texto);
    this.errorMessage.set('');
  }

  private mostrarErro(texto: string): void {
    this.errorMessage.set(texto);
    this.message.set('');
  }
}
