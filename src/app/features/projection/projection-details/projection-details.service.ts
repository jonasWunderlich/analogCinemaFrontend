import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { combineLatest, first, map } from 'rxjs';
import { selectActiveProjectionAuditorium } from 'src/app/+state/auditorium-store/auditorium.selectors';
import { updateCinemasOnMap } from 'src/app/+state/cinema-store/cinema.actions';
import { selectEntities as selectCinemaEntities } from 'src/app/+state/cinema-store/cinema.selectors';
import { selectActiveProjection } from 'src/app/+state/projection-store/projection.selectors';
import { selectEntities as selectEventEntities } from 'src/app/+state/screening-event-store/screening-event.selectors';
import { ProjectionService } from '../projection.service';
import { enteredProjectionDetails } from './projection-details.actions';

@Injectable()
export class ProjectionDetailsService {
  private readonly store = inject(Store);
  private readonly common = inject(ProjectionService);

  activeProjection$ = this.store.select(selectActiveProjection);
  auditorium$ = this.store.select(selectActiveProjectionAuditorium);
  cinema$ = combineLatest([
    this.activeProjection$,
    this.store.select(selectCinemaEntities),
  ]).pipe(
    map(([p, cinemas]) => (p?.cinemaRef ? cinemas[p.cinemaRef] : undefined)),
  );
  event$ = combineLatest([
    this.activeProjection$,
    this.store.select(selectEventEntities),
  ]).pipe(map(([p, events]) => (p?.eventRef ? events[p.eventRef] : undefined)));

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredProjectionDetails({ id }));
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  dispatch(): void {
    // TODO: find more elegant way to dispatch id collection
    this.activeProjection$.pipe(first()).subscribe((proj) => {
      if (proj?.cinemaRef) {
        this.store.dispatch(updateCinemasOnMap({ ids: [proj?.cinemaRef] }));
      }
    });
  }
}
