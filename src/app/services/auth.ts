import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthResponse, LoginDTO, RegistroDTO } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  
  // Signal para saber si estamos logueados y el rol
  estaAutenticado = signal<boolean>(this.tieneToken());
  rolUsuario = signal<string | null>(this.obtenerRol());
  nombreUsuario = signal<string | null>(this.obtenerNombre());

  constructor(private http: HttpClient) { }

  private tieneToken(): boolean {
    return !!localStorage.getItem('token');
  }

  private obtenerRol(): string | null {
    return localStorage.getItem('rol');
  }

  private obtenerNombre(): string | null {
    return localStorage.getItem('nombre');
  }

  login(dto: LoginDTO): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, dto).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('rol', res.rol);
        localStorage.setItem('nombre', res.nombre);
        this.estaAutenticado.set(true);
        this.rolUsuario.set(res.rol);
        this.nombreUsuario.set(res.nombre);
      })
    );
  }

  registro(dto: RegistroDTO): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, dto).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('rol', res.rol);
        localStorage.setItem('nombre', res.nombre);
        this.estaAutenticado.set(true);
        this.rolUsuario.set(res.rol);
        this.nombreUsuario.set(res.nombre);
      })
    );
  }

  logout() {
    localStorage.clear();
    this.estaAutenticado.set(false);
    this.rolUsuario.set(null);
    this.nombreUsuario.set(null);
  }
}