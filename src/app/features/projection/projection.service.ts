import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';
import { selectAuditoriums } from 'src/app/+state/auditorium-store/auditorium.selectors';
import { selectCinemas } from 'src/app/+state/cinema-store/cinema.selectors';
import { selectScreeningEvents } from 'src/app/+state/screening-event-store/screening-event.selectors';
import { ProjectionCreate } from 'src/app/core/_models/projection';
import { FieldOption } from 'src/app/shared/form/field-option';
import {
  triggerProjectionCreation,
  triggerProjectionRemoval,
  triggerProjectionUpdate,
} from './projection.actions';

@Injectable()
export class ProjectionService {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  /** Cinemas, auditoriums and events a projection can refer to. */
  readonly cinemaOptions$ = this.store.select(selectCinemas).pipe(
    map((cinemas): FieldOption[] =>
      [...cinemas]
        .sort((a, b) => a.title.localeCompare(b.title, 'de'))
        .map((c) => ({
          id: c.id,
          label: c.city ? `${c.title} (${c.city})` : c.title,
        })),
    ),
  );
  readonly auditoriums$ = this.store.select(selectAuditoriums);
  readonly eventOptions$ = this.store
    .select(selectScreeningEvents)
    .pipe(
      map((events): FieldOption[] =>
        events.map((e) => ({ id: e.id, label: e.title })),
      ),
    );

  create(projection: ProjectionCreate): void {
    this.store.dispatch(triggerProjectionCreation(projection));
    this.router.navigate(['/projection']);
  }

  delete(id: string): void {
    this.store.dispatch(triggerProjectionRemoval(id));
    this.router.navigate(['/projection']);
  }

  update(id: string, projection: ProjectionCreate): void {
    this.store.dispatch(triggerProjectionUpdate(id, projection));
    this.router.navigate(['/projection']);
  }
}
