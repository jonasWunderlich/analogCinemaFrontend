import { createAction, props } from '@ngrx/store';

export const enteredAuditoriumDetails = createAction(
  '[AuditoriumDetails] Auditorium Details Page entered',
  props<{ id: string }>(),
);
