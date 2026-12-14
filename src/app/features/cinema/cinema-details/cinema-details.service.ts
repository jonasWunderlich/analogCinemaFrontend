import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { map, of } from 'rxjs';
import { selectCinemaAuditoriums } from 'src/app/+state/auditorium-store/auditorium.selectors';
import {
  selectActiveCinema,
  selectCinemaLoading,
} from 'src/app/+state/cinema-store/cinema.selectors';
import { selectCinemaProjections } from 'src/app/+state/projection-store/projection.selectors';
import { selectCinemaReports } from 'src/app/+state/report-store/report.selectors';
import { FILM_GAUGES } from 'src/app/core/_models/auditorium-options';
import {
  filmGaugesOf,
  optionLabels,
} from 'src/app/core/utilities/equipment.utilities';
import { CinemaService } from '../cinema.service';
import { enteredCinemaDetails } from './cinema-details.actions';

@Injectable()
export class CinemaDetailsService {
  private readonly store = inject(Store);
  private readonly common = inject(CinemaService);

  cinema$ = this.store.select(selectActiveCinema);
  projections$ = this.store.select(selectCinemaProjections);
  reports$ = this.store.select(selectCinemaReports);
  loading$ = this.store.select(selectCinemaLoading);
  auditoriums$ = this.store.select(selectCinemaAuditoriums);
  /** Film gauges playable anywhere in the house, e.g. ["70 mm", "35 mm"]. */
  filmGauges$ = this.auditoriums$.pipe(
    map((auditoriums) => optionLabels(FILM_GAUGES, filmGaugesOf(auditoriums))),
  );
  events$ = of([]);

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredCinemaDetails({ id }));
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }
}
