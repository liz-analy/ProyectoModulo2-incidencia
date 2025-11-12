import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: 'incidencia',
        loadChildren: () => import('./pages/incidencias/incidencia.route'),
        canActivate: [authGuard]
    },

    {
        path: 'user',
        loadChildren: () => import('./pages/user/user.routes'),
        canActivate: [authGuard, adminGuard]
    },
    {
        path: 'login',
        loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
    },

    {
        path: '**',
        redirectTo:'',
    },
];
