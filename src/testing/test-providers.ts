import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import localeDe from '@angular/common/locales/de';
import { EnvironmentProviders, LOCALE_ID, Provider } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideRouterStore } from '@ngrx/router-store';
import { provideStore } from '@ngrx/store';
import { provideToastr } from 'ngx-toastr';
import { provideAuditoriumStore } from 'src/app/+state/auditorium-store/auditorium.providers';
import { provideCinemaStore } from 'src/app/+state/cinema-store/cinema.providers';
import { provideMovieStore } from 'src/app/+state/movie-store/movie.providers';
import { provideProjectionStore } from 'src/app/+state/projection-store/projection.providers';
import { provideReportStore } from 'src/app/+state/report-store/report.providers';
import { provideScreeningEventStore } from 'src/app/+state/screening-event-store/screening-event.providers';
import { AnalogKinoBackendService } from 'src/app/core/services/analog-kino-http.service';

registerLocaleData(localeDe);

/**
 * Providers that mirror the app config (store, router, http, toastr) for
 * unit tests. HTTP is backed by HttpTestingController, so no real requests
 * leave the test.
 */
export function provideTestEnvironment(): (Provider | EnvironmentProviders)[] {
  return [
    provideRouter([]),
    provideHttpClient(),
    provideHttpClientTesting(),
    provideStore(),
    provideEffects(),
    provideRouterStore(),
    provideReportStore(),
    provideScreeningEventStore(),
    provideMovieStore(),
    provideCinemaStore(),
    provideAuditoriumStore(),
    provideProjectionStore(),
    provideToastr(),
    AnalogKinoBackendService,
    { provide: LOCALE_ID, useValue: 'de-DE' },
  ];
}
