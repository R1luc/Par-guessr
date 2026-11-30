import { HttpErrorResponse } from '@angular/common/http';

/** Extrai a mensagem de erro enviada pela API ({ erro: '...' }) ou devolve um texto padrão. */
export function mensagemApi(e: unknown, padrao: string): string {
  if (e instanceof HttpErrorResponse) {
    if (e.status === 0) {
      return 'Não foi possível conectar ao servidor. Verifique se o back-end está rodando.';
    }
    const corpo = e.error as { erro?: unknown } | null;
    if (corpo && typeof corpo.erro === 'string') {
      return corpo.erro;
    }
  }
  return padrao;
}
