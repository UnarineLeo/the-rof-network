import { Routes } from '@angular/router';

const loadPage = () => import('./home/home.page').then((m) => m.HomePage);

export const routes: Routes = [
  { path: '', loadComponent: loadPage, data: { page: 'home' } },
  { path: 'portfolio', loadComponent: loadPage, data: { page: 'portfolio' } },
  { path: 'services', loadComponent: loadPage, data: { page: 'services' } },
  { path: 'growth-system', loadComponent: loadPage, data: { page: 'growth' } },
  { path: '**', redirectTo: '' },
];
