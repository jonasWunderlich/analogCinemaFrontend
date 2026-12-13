import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';
import { selectCinemas } from 'src/app/+state/cinema-store/cinema.selectors';
import { AuditoriumCreate } from 'src/app/core/_models/auditorium';
import { FieldOption } from 'src/app/shared/form/field-option';
import {
  triggerAuditoriumCreation,
  triggerAuditoriumRemoval,
  triggerAuditoriumUpdate,
} from './auditorium.actions';

@Injectable()
export class AuditoriumService {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  /** All cinemas as options for the "Kino" select of the form. */
  readonly cinemaOptions$ = this.store.select(selectCinemas).pipe(
    map((cinemas): FieldOption[] =>
      [...cinemas]
        .sort((a, b) => a.title.localeCompare(b.title, 'de'))
        .map((cinema) => ({
          id: cinema.id,
          label: cinema.city
            ? `${cinema.title} (${cinema.city})`
            : cinema.title,
        })),
    ),
  );

  create(auditorium: AuditoriumCreate): void {
    this.store.dispatch(triggerAuditoriumCreation(auditorium));
    this.navigateToCinema(auditorium.cinemaRef);
  }

  delete(id: string, cinemaRef?: string): void {
    this.store.dispatch(triggerAuditoriumRemoval(id));
    this.navigateToCinema(cinemaRef);
  }

  update(id: string, auditorium: AuditoriumCreate): void {
    this.store.dispatch(triggerAuditoriumUpdate(id, auditorium));
    this.router.navigate(['/auditorium', id]);
  }

  private navigateToCinema(cinemaRef?: string): void {
    this.router.navigate(cinemaRef ? ['/cinema', cinemaRef] : ['/cinema']);
  }
}
