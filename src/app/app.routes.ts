import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth.guard';
import MainLayoutComponent from './pages/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component')
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'incidencia',
        loadChildren: () => import('./pages/incidencias/incidencia.route')
      },
      {
        path: 'user',
        loadChildren: () => import('./pages/user/user.routes'),
        canActivate: [adminGuard]
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
