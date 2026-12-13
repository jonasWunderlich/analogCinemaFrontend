import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  selectActiveAuditorium,
  selectActiveAuditoriumCinema,
  selectActiveAuditoriumProjections,
  selectAuditoriumLoading,
} from 'src/app/+state/auditorium-store/auditorium.selectors';
import { updateCinemasOnMap } from 'src/app/+state/cinema-store/cinema.actions';
import { AuditoriumService } from '../auditorium.service';
import { enteredAuditoriumDetails } from './auditorium-details.actions';

@Injectable()
export class AuditoriumDetailsService {
  private readonly store = inject(Store);
  private readonly common = inject(AuditoriumService);

  readonly auditorium$ = this.store.select(selectActiveAuditorium);
  readonly cinema$ = this.store.select(selectActiveAuditoriumCinema);
  readonly projections$ = this.store.select(selectActiveAuditoriumProjections);
  readonly loading$ = this.store.select(selectAuditoriumLoading);

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredAuditoriumDetails({ id }));
    }
  }

  showCinemaOnMap(cinemaId: string): void {
    this.store.dispatch(updateCinemasOnMap({ ids: [cinemaId] }));
  }

  delete(id: string, cinemaRef?: string): void {
    this.common.delete(id, cinemaRef);
  }
}
