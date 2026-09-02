import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home/home.page').then(m => m.HomePage) },
  { path: 'case-studies', loadComponent: () => import('./case-studies/case-studies.page').then(m => m.CaseStudiesPage) },
  { path: 'case-studies/:slug', loadComponent: () => import('./case-studies/case-study.page').then(m => m.CaseStudyPage) },
  { path: 'services', loadComponent: () => import('./services/services.page').then(m => m.ServicesPage) },
  { path: 'growth-system', loadComponent: () => import('./growth-system/growth-system.page').then(m => m.GrowthSystemPage) },
  { path: '**', redirectTo: '' },
];
