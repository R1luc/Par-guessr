import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { providersHttpTeste } from '../../../testing/http';
import { API_URL } from '../api';

import { Auth } from './auth';

describe('Auth', () => {
  let service: Auth;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: providersHttpTeste });
    service = TestBed.inject(Auth);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
    expect(service.isAuthenticated()).toBe(false);
  });

  it('login guarda token e usuário', () => {
    let nome = '';
    service.login('ana@exemplo.com', '123456').subscribe((u) => (nome = u.nome));

    const req = http.expectOne(`${API_URL}/auth/login`);
    expect(req.request.method).toBe('POST');
    req.flush({ token: 'abc', usuario: { id: 1, nome: 'Ana', email: 'ana@exemplo.com' } });

    expect(nome).toBe('Ana');
    expect(service.token()).toBe('abc');
    expect(service.isAuthenticated()).toBe(true);
  });

  it('login com erro não cria sessão', () => {
    let falhou = false;
    service.login('ana@exemplo.com', 'errada').subscribe({ error: () => (falhou = true) });

    http
      .expectOne(`${API_URL}/auth/login`)
      .flush({ erro: 'Email ou senha incorretos.' }, { status: 401, statusText: 'Unauthorized' });

    expect(falhou).toBe(true);
    expect(service.isAuthenticated()).toBe(false);
  });

  it('logout limpa a sessão', () => {
    service.register('Ana', 'ana@exemplo.com', '123456').subscribe();
    http
      .expectOne(`${API_URL}/auth/registro`)
      .flush({ token: 'abc', usuario: { id: 1, nome: 'Ana', email: 'ana@exemplo.com' } });
    expect(service.isAuthenticated()).toBe(true);

    service.logout();
    expect(service.isAuthenticated()).toBe(false);
    expect(service.token()).toBeNull();
  });
});
