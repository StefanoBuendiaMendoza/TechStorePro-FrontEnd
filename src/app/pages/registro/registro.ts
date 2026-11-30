import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { RegistroDTO } from '../../models/auth.model';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {
  modelo: RegistroDTO = { nombre: '', email: '', password: '' };
  error = signal('');

  constructor(private authService: AuthService, private router: Router) {}

  registrarse() {
    this.error.set('');
    this.authService.registro(this.modelo).subscribe({
      next: (res) => {
        console.log('Registro exitoso', res);
        this.router.navigate(['/catalogo']);
      },
      error: (err) => {
        this.error.set('❌ No se pudo registrar. Quizás el email ya existe.');
        console.error(err);
      }
    });
  }

  irALogin() {
    this.router.navigate(['/login']);
  }
}