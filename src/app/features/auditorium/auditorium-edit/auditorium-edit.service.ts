import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectActiveAuditorium } from 'src/app/+state/auditorium-store/auditorium.selectors';
import { AuditoriumCreate } from 'src/app/core/_models/auditorium';
import { AuditoriumService } from '../auditorium.service';
import { enteredAuditoriumEdit } from './auditorium-edit.actions';

@Injectable()
export class AuditoriumEditService {
  private readonly store = inject(Store);
  private readonly common = inject(AuditoriumService);

  private activeId?: string;
  readonly activeAuditorium$ = this.store.select(selectActiveAuditorium);
  readonly cinemaOptions$ = this.common.cinemaOptions$;

  setActiveId(id: string | undefined): void {
    if (id) {
      this.activeId = id;
      this.store.dispatch(enteredAuditoriumEdit({ id }));
    }
  }

  delete(id: string, cinemaRef?: string): void {
    this.common.delete(id, cinemaRef);
  }

  update(item: AuditoriumCreate): void {
    if (this.activeId) {
      this.common.update(this.activeId, item);
    }
  }
}
