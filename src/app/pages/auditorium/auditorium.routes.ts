import { Routes } from '@angular/router';
import { AuditoriumDetailsComponent } from 'src/app/features/auditorium/auditorium-details/auditorium-details.component';
import { AuditoriumService } from 'src/app/features/auditorium/auditorium.service';

export const routes: Routes = [
  {
    path: '',
    providers: [AuditoriumService],
    children: [
      {
        path: ':id',
        title: 'Kinosaal',
        component: AuditoriumDetailsComponent,
      },
    ],
  },
];
