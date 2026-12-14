import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import { Auditorium } from 'src/app/core/_models/auditorium';
import { enteredAuditoriumDetails } from 'src/app/features/auditorium/auditorium-details/auditorium-details.actions';
import { enteredAuditoriumEdit } from 'src/app/features/auditorium/auditorium-edit/auditorium-edit.actions';
import {
  triggerAuditoriumCreation,
  triggerAuditoriumRemoval,
  triggerAuditoriumUpdate,
} from 'src/app/features/auditorium/auditorium.actions';
import * as AuditoriumActions from './auditorium.actions';

export const auditoriumFeatureKey = 'auditorium';

export interface State extends EntityState<Auditorium> {
  activeAuditoriumId: string | undefined;
  loadingStates: {
    loadingAuditorium: boolean;
    loadingAuditoriums: boolean;
    createAuditorium: boolean;
    deleteAuditorium: boolean;
    updateAuditorium: boolean;
  };
}

export const auditoriumAdapter: EntityAdapter<Auditorium> =
  createEntityAdapter<Auditorium>({
    selectId: (auditorium) => auditorium.id,
  });

export const initialState: State = auditoriumAdapter.getInitialState({
  activeAuditoriumId: undefined,
  loadingStates: {
    loadingAuditorium: false,
    loadingAuditoriums: false,
    createAuditorium: false,
    deleteAuditorium: false,
    updateAuditorium: false,
  },
});

type LoadingKey = keyof State['loadingStates'];

function setLoading(state: State, key: LoadingKey, value: boolean): State {
  return {
    ...state,
    loadingStates: { ...state.loadingStates, [key]: value },
  };
}

export const reducer = createReducer(
  initialState,
  on(AuditoriumActions.loadAuditoriums, (state) =>
    setLoading(state, 'loadingAuditoriums', true),
  ),
  on(AuditoriumActions.loadAuditoriumsSucceeded, (state, action) =>
    auditoriumAdapter.setAll(
      action.auditoriums,
      setLoading(state, 'loadingAuditoriums', false),
    ),
  ),
  on(AuditoriumActions.loadAuditoriumsFailed, (state) =>
    setLoading(state, 'loadingAuditoriums', false),
  ),
  on(enteredAuditoriumDetails, enteredAuditoriumEdit, (state, action) => ({
    ...setLoading(state, 'loadingAuditorium', true),
    activeAuditoriumId: action.id,
  })),
  on(AuditoriumActions.loadAuditoriumByIdSucceeded, (state, action) =>
    auditoriumAdapter.setOne(
      action.auditorium,
      setLoading(state, 'loadingAuditorium', false),
    ),
  ),
  on(AuditoriumActions.loadAuditoriumByIdFailed, (state) =>
    setLoading(state, 'loadingAuditorium', false),
  ),
  on(triggerAuditoriumCreation, (state) =>
    setLoading(state, 'createAuditorium', true),
  ),
  on(AuditoriumActions.createAuditoriumSucceeded, (state, action) =>
    auditoriumAdapter.addOne(
      action.auditorium,
      setLoading(state, 'createAuditorium', false),
    ),
  ),
  on(AuditoriumActions.createAuditoriumFailed, (state) =>
    setLoading(state, 'createAuditorium', false),
  ),
  on(triggerAuditoriumUpdate, (state) =>
    setLoading(state, 'updateAuditorium', true),
  ),
  on(AuditoriumActions.updateAuditoriumSucceeded, (state, action) =>
    auditoriumAdapter.setOne(
      action.auditorium,
      setLoading(state, 'updateAuditorium', false),
    ),
  ),
  on(AuditoriumActions.updateAuditoriumFailed, (state) =>
    setLoading(state, 'updateAuditorium', false),
  ),
  on(triggerAuditoriumRemoval, (state) =>
    setLoading(state, 'deleteAuditorium', true),
  ),
  on(AuditoriumActions.deleteAuditoriumSucceeded, (state, action) =>
    auditoriumAdapter.removeOne(
      action.id,
      setLoading(state, 'deleteAuditorium', false),
    ),
  ),
  on(AuditoriumActions.deleteAuditoriumFailed, (state) =>
    setLoading(state, 'deleteAuditorium', false),
  ),
);

export const auditoriumFeature = createFeature({
  name: auditoriumFeatureKey,
  reducer,
});
