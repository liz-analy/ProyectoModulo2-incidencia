import { Routes } from '@angular/router';

export const incidenciaRoutes: Routes =[
    {
        path: '',
        loadComponent: () => import('./components/incidencia-list/incidencia-list')
    },

    {
        path: 'create-incidencia',
        loadComponent: () => import('./components/incidencia-create/incidencia-create')
    },

    {
        path: ':id',
        loadComponent: () => import('./components/incidencia-edit/incidencia-edit')
    },
    
]

export default incidenciaRoutes;