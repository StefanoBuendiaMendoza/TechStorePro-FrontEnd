import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Catalogo } from './pages/catalogo/catalogo';
import { Admin } from './pages/admin/admin';
import { Carrito } from './pages/carrito/carrito'; 
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'registro', component: Registro },
    { path: 'catalogo', component: Catalogo },
    { path: 'admin', component: Admin, canActivate: [adminGuard] },
    { path: 'carrito', component: Carrito },
    { path: '**', redirectTo: 'catalogo' }
];