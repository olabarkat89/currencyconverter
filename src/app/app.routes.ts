import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () =>
      import('./core/layout/home-page/home-page.component').then((m) => m.HomePageComponent),
  },
  {
     path: ':base',
    loadComponent: () =>
      import('./core/layout/details/details.component').then((m) => m.DetailsComponent),
  },
];
