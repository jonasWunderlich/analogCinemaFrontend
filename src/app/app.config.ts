import { registerLocaleData } from '@angular/common';
import {
  provideHttpClient,
  withInterceptors,
  withXhr,
} from '@angular/common/http';
import localeDe from '@angular/common/locales/de';
import {
  ApplicationConfig,
  InjectionToken,
  LOCALE_ID,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  provideRouter,
  TitleStrategy,
  withHashLocation,
} from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideRouterStore } from '@ngrx/router-store';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideToastr } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { provideAuditoriumStore } from './+state/auditorium-store/auditorium.providers';
import { provideCinemaStore } from './+state/cinema-store/cinema.providers';
import { provideMovieStore } from './+state/movie-store/movie.providers';
import { provideProjectionStore } from './+state/projection-store/projection.providers';
import { provideReportStore } from './+state/report-store/report.providers';
import { provideScreeningEventStore } from './+state/screening-event-store/screening-event.providers';
import { routes } from './app.routes';
import { AnalogKinoBackendService } from './core/services/analog-kino-http.service';
import { authInterceptor } from './core/services/auth.interceptor';
import { CustomTitleStrategy } from './core/services/custom-title-strategy.service';
import { tmdbAuthInterceptor } from './core/tmdb/tmdb-auth.interceptor';

registerLocaleData(localeDe);

export interface AppConfig {
  title: string;
  theme: string;
  enableAdmin: boolean;
  mockMode: boolean;
}

const defaultConfig: AppConfig = {
  title: 'analogkino.net',
  theme: 'dark',
  enableAdmin: true,
  mockMode: true,
};

export const APP_CONFIG = new InjectionToken<AppConfig>('app-config', {
  providedIn: 'root',
  factory: () => defaultConfig,
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideRouter(routes, withHashLocation()),
    provideHttpClient(
      withXhr(),
      withInterceptors([authInterceptor, tmdbAuthInterceptor]),
    ),
    provideStore(
      {},
      {
        runtimeChecks: {
          strictActionImmutability: true,
          strictActionSerializability: true,
          strictActionTypeUniqueness: true,
          strictActionWithinNgZone: true,
          strictStateImmutability: true,
          strictStateSerializability: true,
        },
      },
    ),
    provideEffects(),
    provideRouterStore(),
    // HINT: There seems to be an issue if the angular dev tools are running simultanesly
    provideStoreDevtools({
      maxAge: 25, // Retains last 25 states
      logOnly: environment.production, // Restrict extension to log-only mode
      connectInZone: true,
    }),
    provideReportStore(),
    provideScreeningEventStore(),
    provideMovieStore(),
    provideCinemaStore(),
    provideAuditoriumStore(),
    provideProjectionStore(),
    provideToastr({
      timeOut: 10000,
      positionClass: 'toast-bottom-right',
    }),
    AnalogKinoBackendService,
    { provide: APP_CONFIG, useValue: defaultConfig },
    { provide: LOCALE_ID, useValue: 'de-DE' },
    { provide: TitleStrategy, useClass: CustomTitleStrategy },
  ],
};
