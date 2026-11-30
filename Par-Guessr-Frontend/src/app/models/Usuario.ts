export interface Usuario {
  id: number;
  nome: string;
  email: string;
}

/** Usuário logado, com a foto de perfil (guardada só no navegador). */
export interface UsuarioAutenticado extends Usuario {
  fotoUrl: string;
}

export interface AuthResponse {
  token: string;
  usuario: Usuario;
}

export interface CadastroRequest {
  nome: string;
  email: string;
  senha: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}
