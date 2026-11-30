import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

/** Providers de HTTP para os testes (nenhuma requisição real é feita). */
export const providersHttpTeste = [provideHttpClient(), provideHttpClientTesting()];
