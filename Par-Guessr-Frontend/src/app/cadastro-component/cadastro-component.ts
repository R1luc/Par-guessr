import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../core/services/auth';
import { mensagemApi } from '../core/erros';

@Component({
  selector: 'app-cadastro-component',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro-component.html',
  styleUrl: './cadastro-component.scss',
})
export class CadastroComponent {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  readonly registerForm = new FormGroup({
    nick: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)],
    }),
    confirmPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  submitted = false;
  readonly enviando = signal(false);
  readonly errorMessage = signal('');

  submit(): void {
    this.submitted = true;
    this.errorMessage.set('');

    const { nick, email, password, confirmPassword } = this.registerForm.getRawValue();
    if (this.registerForm.invalid || this.enviando()) {
      return;
    }

    if (password !== confirmPassword) {
      this.errorMessage.set('As senhas precisam ser iguais.');
      return;
    }

    this.enviando.set(true);
    this.auth.register(nick, email, password).subscribe({
      next: () => this.router.navigateByUrl('/home'),
      error: (e: unknown) => {
        this.errorMessage.set(mensagemApi(e, 'Não foi possível criar a conta. Tente novamente.'));
        this.enviando.set(false);
      },
    });
  }
}
