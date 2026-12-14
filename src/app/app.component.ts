import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadAuditoriums } from './+state/auditorium-store/auditorium.actions';
import { loadCinemas } from './+state/cinema-store/cinema.actions';
import { loadProjections } from './+state/projection-store/projection.actions';
import { loadReports } from './+state/report-store/report.actions';
import { loadScreeningEvents } from './+state/screening-event-store/screening-event.actions';
import { APP_CONFIG } from './app.config';
import { AuthService } from './core/services/auth.service';
import { LayoutComponent } from './layout/layout/layout.component';
import { NavigationComponent } from './layout/navigation/navigation.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, NavigationComponent, LayoutComponent, RouterOutlet],
})
export class AppComponent {
  auth = inject(AuthService);
  store = inject(Store);
  appConfig = inject(APP_CONFIG);
  appTitle = this.appConfig.title;
  theme = this.appConfig.theme;

  constructor() {
    this.store.dispatch(loadScreeningEvents());
    this.store.dispatch(loadProjections());
    this.store.dispatch(loadCinemas());
    this.store.dispatch(loadAuditoriums());
    this.store.dispatch(loadReports());
  }
}
