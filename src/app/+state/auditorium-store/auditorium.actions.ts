import { createAction, props } from '@ngrx/store';
import { Auditorium } from 'src/app/core/_models/auditorium';

export const loadAuditoriums = createAction(
  '[AuditoriumStore] loading Auditoriums triggered',
);

export const loadAuditoriumsSucceeded = createAction(
  '[Auditorium] Auditoriums successfully loaded',
  props<{ auditoriums: Auditorium[] }>(),
);

export const loadAuditoriumsFailed = createAction(
  '[Auditorium] load Auditoriums failed',
  props<{ error: string }>(),
);

export const loadAuditoriumByIdSucceeded = createAction(
  '[Auditorium] Auditorium successfully loaded',
  props<{ auditorium: Auditorium }>(),
);

export const loadAuditoriumByIdFailed = createAction(
  '[Auditorium] load Auditorium failed',
  props<{ error: string }>(),
);

export const createAuditoriumSucceeded = createAction(
  '[Auditorium] Auditorium successfully created',
  props<{ auditorium: Auditorium }>(),
);

export const createAuditoriumFailed = createAction(
  '[Auditorium] create Auditorium failed',
  props<{ error: string }>(),
);

export const updateAuditoriumSucceeded = createAction(
  '[Auditorium] Auditorium successfully updated',
  props<{ auditorium: Auditorium }>(),
);

export const updateAuditoriumFailed = createAction(
  '[Auditorium] update Auditorium failed',
  props<{ error: string }>(),
);

export const deleteAuditoriumSucceeded = createAction(
  '[Auditorium] Auditorium successfully deleted',
  props<{ id: string }>(),
);

export const deleteAuditoriumFailed = createAction(
  '[Auditorium] delete Auditorium failed',
  props<{ error: string }>(),
);
