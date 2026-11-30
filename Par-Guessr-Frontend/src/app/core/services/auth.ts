import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_URL } from '../api';
import { AuthResponse, Usuario, UsuarioAutenticado } from '../../models/Usuario';

const CHAVE_TOKEN = 'par-guessr:token';
const CHAVE_USUARIO = 'par-guessr:usuario';
const CHAVE_FOTO = 'par-guessr:foto:';
/** Chaves da versão com dados fake (guardavam senhas em texto puro): são apagadas. */
const CHAVES_ANTIGAS = ['par-guessr-user', 'par-guessr-accounts', 'par-guessr-fake-jogo'];

export const FOTO_PADRAO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='%23ddd'/%3E%3Ccircle cx='48' cy='35' r='18' fill='%23999'/%3E%3Cpath d='M18 88c2-24 58-24 60 0' fill='%23999'/%3E%3C/svg%3E";

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);

  readonly token = signal<string | null>(null);
  readonly user = signal<UsuarioAutenticado | null>(null);

  constructor() {
    CHAVES_ANTIGAS.forEach((chave) => this.remover(chave));
    this.token.set(this.ler(CHAVE_TOKEN));
    this.user.set(this.lerUsuario());
  }

  isAuthenticated(): boolean {
    return this.token() !== null && this.user() !== null;
  }

  login(email: string, senha: string): Observable<UsuarioAutenticado> {
    return this.http
      .post<AuthResponse>(`${API_URL}/auth/login`, { email, senha })
      .pipe(map((resposta) => this.iniciarSessao(resposta)));
  }

  register(nome: string, email: string, senha: string): Observable<UsuarioAutenticado> {
    return this.http
      .post<AuthResponse>(`${API_URL}/auth/registro`, { nome: nome.trim(), email, senha })
      .pipe(map((resposta) => this.iniciarSessao(resposta)));
  }

  atualizarNome(nome: string): Observable<UsuarioAutenticado> {
    return this.http
      .put<Usuario>(`${API_URL}/auth/me`, { nome: nome.trim() })
      .pipe(map((usuario) => this.salvarUsuario(usuario)));
  }

  alterarSenha(senhaAtual: string, novaSenha: string): Observable<void> {
    return this.http.put<void>(`${API_URL}/auth/senha`, { senhaAtual, novaSenha });
  }

  /** A foto de perfil fica só neste navegador (o back-end não guarda fotos). */
  atualizarFoto(foto: string): boolean {
    const atual = this.user();
    if (!atual || !this.gravar(CHAVE_FOTO + atual.id, foto)) {
      return false;
    }
    this.user.set({ ...atual, fotoUrl: foto });
    return true;
  }

  logout(): void {
    this.token.set(null);
    this.user.set(null);
    this.remover(CHAVE_TOKEN);
    this.remover(CHAVE_USUARIO);
  }

  private iniciarSessao(resposta: AuthResponse): UsuarioAutenticado {
    this.gravar(CHAVE_TOKEN, resposta.token);
    this.token.set(resposta.token);
    return this.salvarUsuario(resposta.usuario);
  }

  private salvarUsuario(usuario: Usuario): UsuarioAutenticado {
    const base: Usuario = { id: usuario.id, nome: usuario.nome, email: usuario.email };
    this.gravar(CHAVE_USUARIO, JSON.stringify(base));
    const completo: UsuarioAutenticado = {
      ...base,
      fotoUrl: this.ler(CHAVE_FOTO + base.id) ?? FOTO_PADRAO,
    };
    this.user.set(completo);
    return completo;
  }

  private lerUsuario(): UsuarioAutenticado | null {
    if (!this.ler(CHAVE_TOKEN)) {
      return null;
    }
    try {
      const u = JSON.parse(this.ler(CHAVE_USUARIO) ?? 'null') as Partial<Usuario> | null;
      if (!u || typeof u.id !== 'number' || typeof u.nome !== 'string' || typeof u.email !== 'string') {
        return null;
      }
      return {
        id: u.id,
        nome: u.nome,
        email: u.email,
        fotoUrl: this.ler(CHAVE_FOTO + u.id) ?? FOTO_PADRAO,
      };
    } catch {
      return null;
    }
  }

  private ler(chave: string): string | null {
    try {
      return localStorage.getItem(chave);
    } catch {
      return null;
    }
  }

  private gravar(chave: string, valor: string): boolean {
    try {
      localStorage.setItem(chave, valor);
      return true;
    } catch {
      return false;
    }
  }

  private remover(chave: string): void {
    try {
      localStorage.removeItem(chave);
    } catch {
      // armazenamento indisponível
    }
  }
}
