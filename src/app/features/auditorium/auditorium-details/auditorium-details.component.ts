import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Auditorium } from 'src/app/core/_models/auditorium';
import { auditoriumHighlights } from 'src/app/core/utilities/equipment.utilities';
import { AuditoriumSheetComponent } from 'src/app/shared/view/auditorium-sheet/auditorium-sheet.component';
import { EquipmentBadgesComponent } from 'src/app/shared/view/equipment-badges/equipment-badges.component';
import { LoadingComponent } from '../../../shared/ui/loading/loading.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionListComponent } from '../../../shared/view/projection-list/projection-list.component';
import { AuditoriumDetailsService } from './auditorium-details.service';

@Component({
  selector: 'app-auditorium-details',
  templateUrl: './auditorium-details.component.html',
  styleUrls: ['./auditorium-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AuditoriumDetailsService],
  imports: [
    RouterLink,
    LoadingComponent,
    OverviewListActionsComponent,
    ProjectionListComponent,
    EquipmentBadgesComponent,
    AuditoriumSheetComponent,
  ],
})
export class AuditoriumDetailsComponent {
  private readonly facade = inject(AuditoriumDetailsService);

  protected readonly auditorium = toSignal(this.facade.auditorium$);
  protected readonly cinema = toSignal(this.facade.cinema$);
  protected readonly projections = toSignal(this.facade.projections$, {
    initialValue: [],
  });
  protected readonly loading = toSignal(this.facade.loading$);

  protected readonly highlights = computed(() => {
    const auditorium = this.auditorium();
    return auditorium ? auditoriumHighlights(auditorium) : [];
  });

  constructor() {
    inject(ActivatedRoute)
      .params.pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe((params) => this.facade.setActiveId(params['id']));

    effect(() => {
      const cinema = this.cinema();
      if (cinema) this.facade.showCinemaOnMap(cinema.id);
    });
  }

  delete(auditorium: Auditorium): void {
    this.facade.delete(auditorium.id, auditorium.cinemaRef);
  }
}
