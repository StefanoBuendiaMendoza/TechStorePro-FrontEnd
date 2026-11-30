import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { LoginDTO } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  modelo: LoginDTO = { email: '', password: '' };
  error = signal('');

  constructor(private authService: AuthService, private router: Router) {}

  iniciarSesion() {
    this.error.set('');
    this.authService.login(this.modelo).subscribe({
      next: (res) => {
        console.log('Login exitoso', res);
        this.router.navigate(['/catalogo']); // Redirigir al catálogo
      },
      error: (err) => {
        this.error.set('❌ Credenciales incorrectas. Inténtalo de nuevo.');
        console.error(err);
      }
    });
  }

  irARegistro() {
    this.router.navigate(['/registro']);
  }
}