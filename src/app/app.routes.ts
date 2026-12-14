import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'about',
    pathMatch: 'full',
  },
  {
    path: 'about',
    loadChildren: () =>
      import('./pages/about/about.routes').then((m) => m.routes),
  },
  {
    path: 'event',
    loadChildren: () =>
      import('./pages/screening-event/screening-event.routes').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'cinema',
    loadChildren: () =>
      import('./pages/cinema/cinema.routes').then((m) => m.routes),
  },
  {
    path: 'auditorium',
    loadChildren: () =>
      import('./pages/auditorium/auditorium.routes').then((m) => m.routes),
  },
  {
    path: 'report',
    loadChildren: () =>
      import('./pages/report/report.routes').then((m) => m.routes),
  },
  {
    path: 'projection',
    loadChildren: () =>
      import('./pages/projection/projection.routes').then((m) => m.routes),
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./pages/admin/admin.routes').then((m) => m.routes),
    canMatch: [authGuard],
  },
  {
    path: '**',
    redirectTo: 'event',
  },
];
