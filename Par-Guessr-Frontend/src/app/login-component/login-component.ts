import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth } from '../core/services/auth';
import { mensagemApi } from '../core/erros';

@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss',
})
export class LoginComponent {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  submitted = false;
  readonly enviando = signal(false);
  readonly errorMessage = signal('');

  submit(): void {
    this.submitted = true;
    if (this.loginForm.invalid || this.enviando()) {
      return;
    }

    this.errorMessage.set('');
    this.enviando.set(true);
    const { email, password } = this.loginForm.getRawValue();
    this.auth.login(email, password).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(returnUrl || '/home');
      },
      error: (e: unknown) => {
        this.errorMessage.set(mensagemApi(e, 'Não foi possível entrar. Tente novamente.'));
        this.enviando.set(false);
      },
    });
  }
}
