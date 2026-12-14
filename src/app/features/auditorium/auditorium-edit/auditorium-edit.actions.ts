import { createAction, props } from '@ngrx/store';

export const enteredAuditoriumEdit = createAction(
  '[AuditoriumEdit] Auditorium Edit entered',
  props<{ id: string }>(),
);
