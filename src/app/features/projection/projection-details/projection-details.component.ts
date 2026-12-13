import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { map } from 'rxjs';
import {
  ASPECT_RATIOS,
  FILM_SOUND_FORMATS,
} from 'src/app/core/_models/auditorium-options';
import {
  LANGUAGE_VERSIONS,
  PROJECTION_CHARACTERS,
  PROJECTION_FORMATS,
} from 'src/app/core/_models/projection-options';
import { auditoriumHighlights } from 'src/app/core/utilities/equipment.utilities';
import { OptionLabelPipe } from 'src/app/shared/pipes/option-label.pipe';
import { EquipmentBadgesComponent } from 'src/app/shared/view/equipment-badges/equipment-badges.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionDetailsService } from './projection-details.service';

@Component({
  selector: 'app-projection',
  templateUrl: './projection-details.component.html',
  styleUrls: ['./projection-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectionDetailsService],
  imports: [
    OverviewListActionsComponent,
    EquipmentBadgesComponent,
    OptionLabelPipe,
    RouterLink,
    DatePipe,
    PushPipe,
  ],
})
export class ProjectionDetailsComponent implements OnInit {
  private readonly facade = inject(ProjectionDetailsService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  activeProjection$ = this.facade.activeProjection$;
  cinema$ = this.facade.cinema$;
  event$ = this.facade.event$;
  auditorium$ = this.facade.auditorium$;
  auditoriumHighlights$ = this.auditorium$.pipe(
    map((auditorium) => (auditorium ? auditoriumHighlights(auditorium) : [])),
  );

  protected readonly options = {
    formats: PROJECTION_FORMATS,
    aspectRatios: ASPECT_RATIOS,
    soundFormats: FILM_SOUND_FORMATS,
    versions: LANGUAGE_VERSIONS,
    characters: PROJECTION_CHARACTERS,
  };

  ngOnInit(): void {
    this.facade.dispatch();
    this.route.params
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => this.facade.setActiveId(params['id']));
  }

  delete(id: string): void {
    this.facade.delete(id);
  }
}
