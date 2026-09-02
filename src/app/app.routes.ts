import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home/home.page').then(m => m.HomePage) },
  { path: 'portfolio', loadComponent: () => import('./portfolio/portfolio.page').then(m => m.PortfolioPage) },
  { path: 'portfolio/:slug', loadComponent: () => import('./portfolio/case-study.page').then(m => m.CaseStudyPage) },
  { path: 'services', loadComponent: () => import('./services/services.page').then(m => m.ServicesPage) },
  { path: 'growth-system', loadComponent: () => import('./growth-system/growth-system.page').then(m => m.GrowthSystemPage) },
  { path: '**', redirectTo: '' },
];
