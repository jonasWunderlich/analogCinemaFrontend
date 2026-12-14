import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import {
  CINEMA_ACCESSIBILITY,
  CINEMA_AMENITIES,
  CINEMA_STATUS,
  CINEMA_TYPES,
  COUNTRIES,
} from 'src/app/core/_models/cinema-options';
import { LoggedinOnlyDirective } from 'src/app/core/guards/loggedin-only.directive';
import { OptionLabelPipe } from 'src/app/shared/pipes/option-label.pipe';
import { AuditoriumListComponent } from 'src/app/shared/view/auditorium-list/auditorium-list.component';
import { EquipmentBadgesComponent } from 'src/app/shared/view/equipment-badges/equipment-badges.component';
import { LoadingComponent } from '../../../shared/ui/loading/loading.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionListComponent } from '../../../shared/view/projection-list/projection-list.component';
import { ReportListComponent } from '../../../shared/view/report-list/report-list.component';
import { CinemaDetailsService } from './cinema-details.service';

@Component({
  selector: 'app-cinema',
  templateUrl: './cinema-details.component.html',
  styleUrls: ['./cinema-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CinemaDetailsService],
  imports: [
    RouterLink,
    LoggedinOnlyDirective,
    OptionLabelPipe,
    AuditoriumListComponent,
    EquipmentBadgesComponent,
    LoadingComponent,
    OverviewListActionsComponent,
    ProjectionListComponent,
    ReportListComponent,
    PushPipe,
  ],
})
export class CinemaDetailsComponent implements OnInit {
  private readonly facade = inject(CinemaDetailsService);
  private readonly route = inject(ActivatedRoute);

  cinema$ = this.facade.cinema$;
  projections$ = this.facade.projections$;
  reports$ = this.facade.reports$;
  events$ = this.facade.events$;
  loading$ = this.facade.loading$;
  auditoriums$ = this.facade.auditoriums$;
  filmGauges$ = this.facade.filmGauges$;

  protected readonly options = {
    types: CINEMA_TYPES,
    status: CINEMA_STATUS,
    countries: COUNTRIES,
    amenities: CINEMA_AMENITIES,
    accessibility: CINEMA_ACCESSIBILITY,
  };

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.facade.setActiveId(params['id']);
    });
  }

  delete(id: string): void {
    this.facade.delete(id);
  }
}
