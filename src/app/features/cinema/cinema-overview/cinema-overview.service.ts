import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { combineLatest, map } from 'rxjs';
import { selectAuditoriums } from 'src/app/+state/auditorium-store/auditorium.selectors';
import {
  selectCinemas,
  selectCinemasLoading,
} from 'src/app/+state/cinema-store/cinema.selectors';
import { Auditorium } from 'src/app/core/_models/auditorium';
import { FILM_GAUGES } from 'src/app/core/_models/auditorium-options';
import { CINEMA_TYPES } from 'src/app/core/_models/cinema-options';
import {
  filmGaugesOf,
  optionLabel,
  optionLabels,
} from 'src/app/core/utilities/equipment.utilities';
import { CinemaService } from '../cinema.service';
import { enteredCinemaOverview } from './cinema-overview.actions';

@Injectable()
export class CinemaOverviewService {
  private readonly store = inject(Store);
  private readonly common = inject(CinemaService);

  cinemas$ = this.store.select(selectCinemas);
  loading$ = this.store.select(selectCinemasLoading);

  /** Cinemas with their type and the film gauges of all their auditoriums. */
  items$ = combineLatest([
    this.cinemas$,
    this.store.select(selectAuditoriums),
  ]).pipe(
    map(([cinemas, auditoriums]) => {
      const byCinema = new Map<string, Auditorium[]>();
      for (const auditorium of auditoriums) {
        const list = byCinema.get(auditorium.cinemaRef) ?? [];
        list.push(auditorium);
        byCinema.set(auditorium.cinemaRef, list);
      }
      return cinemas.map((cinema) => {
        const cinemaAuditoriums = byCinema.get(cinema.id) ?? [];
        return {
          cinema,
          type: optionLabel(CINEMA_TYPES, cinema.type),
          auditoriumCount: cinemaAuditoriums.length,
          filmGauges: optionLabels(
            FILM_GAUGES,
            filmGaugesOf(cinemaAuditoriums),
          ),
        };
      });
    }),
  );

  public dispatchEnter(): void {
    this.store.dispatch(enteredCinemaOverview());
  }

  public delete(id: string): void {
    this.common.delete(id);
  }
}
