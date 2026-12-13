import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { EquipmentBadgesComponent } from 'src/app/shared/view/equipment-badges/equipment-badges.component';
import { LoadingComponent } from '../../../shared/ui/loading/loading.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { CinemaOverviewService } from './cinema-overview.service';

@Component({
  selector: 'app-cinema-overview',
  templateUrl: './cinema-overview.component.html',
  styleUrls: ['./cinema-overview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CinemaOverviewService],
  imports: [
    LoadingComponent,
    RouterLink,
    OverviewListActionsComponent,
    EquipmentBadgesComponent,
    PushPipe,
  ],
})
export class CinemaOverviewComponent {
  private readonly facade = inject(CinemaOverviewService);

  items$ = this.facade.items$;
  loading$ = this.facade.loading$;

  constructor() {
    this.facade.dispatchEnter();
  }

  delete(id: string) {
    this.facade.delete(id);
  }
}
