import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ActionCreator } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, filter, map, switchMap, tap } from 'rxjs/operators';
import { NOTIFICATION_MESSAGES } from 'src/app/core/constants/notification-messages';
import { AnalogKinoBackendService } from 'src/app/core/services/analog-kino-http.service';
import { NotificationService } from 'src/app/core/services/notification.service';
import { enteredAuditoriumDetails } from 'src/app/features/auditorium/auditorium-details/auditorium-details.actions';
import { enteredAuditoriumEdit } from 'src/app/features/auditorium/auditorium-edit/auditorium-edit.actions';
import {
  triggerAuditoriumCreation,
  triggerAuditoriumRemoval,
  triggerAuditoriumUpdate,
} from 'src/app/features/auditorium/auditorium.actions';
import * as AuditoriumActions from './auditorium.actions';

const CONTEXT = 'Kinosaal';

@Injectable()
export class AuditoriumEffects {
  private readonly actions$ = inject(Actions);
  private readonly notificationService = inject(NotificationService);
  private readonly http = inject(AnalogKinoBackendService);

  loadAuditoriums$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuditoriumActions.loadAuditoriums),
      switchMap(() =>
        this.http.getAuditoriums().pipe(
          map((auditoriums) =>
            AuditoriumActions.loadAuditoriumsSucceeded({ auditoriums }),
          ),
          catchError((error) =>
            of(AuditoriumActions.loadAuditoriumsFailed({ error })),
          ),
        ),
      ),
    ),
  );

  loadAuditoriumById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(enteredAuditoriumDetails, enteredAuditoriumEdit),
      filter((params) => params?.id?.length > 0),
      switchMap((params) =>
        this.http.getAuditoriumById(params.id).pipe(
          map((auditorium) =>
            AuditoriumActions.loadAuditoriumByIdSucceeded({ auditorium }),
          ),
          catchError((error) =>
            of(AuditoriumActions.loadAuditoriumByIdFailed({ error })),
          ),
        ),
      ),
    ),
  );

  createAuditorium$ = createEffect(() =>
    this.actions$.pipe(
      ofType(triggerAuditoriumCreation),
      filter((params) => !!params?.auditorium),
      switchMap((params) =>
        this.http.createAuditorium(params.auditorium).pipe(
          map((auditorium) =>
            AuditoriumActions.createAuditoriumSucceeded({ auditorium }),
          ),
          catchError((error) =>
            of(AuditoriumActions.createAuditoriumFailed({ error })),
          ),
        ),
      ),
    ),
  );

  updateAuditorium$ = createEffect(() =>
    this.actions$.pipe(
      ofType(triggerAuditoriumUpdate),
      filter((params) => !!params?.id && !!params?.auditorium),
      switchMap((params) =>
        this.http.updateAuditorium(params.id, params.auditorium).pipe(
          map((auditorium) =>
            AuditoriumActions.updateAuditoriumSucceeded({ auditorium }),
          ),
          catchError((error) =>
            of(AuditoriumActions.updateAuditoriumFailed({ error })),
          ),
        ),
      ),
    ),
  );

  deleteAuditorium$ = createEffect(() =>
    this.actions$.pipe(
      ofType(triggerAuditoriumRemoval),
      filter((params) => !!params?.id),
      switchMap((params) =>
        this.http.deleteAuditorium(params.id).pipe(
          map((id) => AuditoriumActions.deleteAuditoriumSucceeded({ id })),
          catchError((error) =>
            of(AuditoriumActions.deleteAuditoriumFailed({ error })),
          ),
        ),
      ),
    ),
  );

  /* NOTIFICATIONS */

  private notify(
    action: ActionCreator,
    kind: 'success' | 'error',
    message: string,
  ) {
    return createEffect(
      () =>
        this.actions$.pipe(
          ofType(action),
          tap(() => this.notificationService[kind](message, CONTEXT)),
        ),
      { dispatch: false },
    );
  }

  loadAuditoriumByIdFailed$ = this.notify(
    AuditoriumActions.loadAuditoriumByIdFailed,
    'error',
    NOTIFICATION_MESSAGES.loadOneFail,
  );
  loadAuditoriumsFailed$ = this.notify(
    AuditoriumActions.loadAuditoriumsFailed,
    'error',
    NOTIFICATION_MESSAGES.loadAllFail,
  );
  createAuditoriumSucceeded$ = this.notify(
    AuditoriumActions.createAuditoriumSucceeded,
    'success',
    NOTIFICATION_MESSAGES.createdSuccess,
  );
  createAuditoriumFailed$ = this.notify(
    AuditoriumActions.createAuditoriumFailed,
    'error',
    NOTIFICATION_MESSAGES.createdFail,
  );
  updateAuditoriumSucceeded$ = this.notify(
    AuditoriumActions.updateAuditoriumSucceeded,
    'success',
    NOTIFICATION_MESSAGES.updatedSuccess,
  );
  updateAuditoriumFailed$ = this.notify(
    AuditoriumActions.updateAuditoriumFailed,
    'error',
    NOTIFICATION_MESSAGES.updatedFail,
  );
  deleteAuditoriumSucceeded$ = this.notify(
    AuditoriumActions.deleteAuditoriumSucceeded,
    'success',
    NOTIFICATION_MESSAGES.deletedSuccess,
  );
  deleteAuditoriumFailed$ = this.notify(
    AuditoriumActions.deleteAuditoriumFailed,
    'error',
    NOTIFICATION_MESSAGES.deletedFail,
  );
}
