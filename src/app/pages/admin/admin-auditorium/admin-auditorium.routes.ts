import { Routes } from '@angular/router';
import { AuditoriumCreateComponent } from 'src/app/features/auditorium/auditorium-create/auditorium-create.component';
import { AuditoriumEditComponent } from 'src/app/features/auditorium/auditorium-edit/auditorium-edit.component';
import { AuditoriumService } from 'src/app/features/auditorium/auditorium.service';

export const routes: Routes = [
  {
    path: '',
    providers: [AuditoriumService],
    children: [
      {
        path: '',
        title: 'Kinosaal erstellen',
        component: AuditoriumCreateComponent,
      },
      {
        path: ':id',
        title: 'Kinosaal bearbeiten',
        component: AuditoriumEditComponent,
      },
    ],
  },
];
