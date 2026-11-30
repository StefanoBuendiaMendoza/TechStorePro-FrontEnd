export interface AuthResponse {
  token: string;
  nombre: string;
  email: string;
  rol: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegistroDTO {
  nombre: string;
  email: string;
  password: string;
}