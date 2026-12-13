import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Auditorium } from 'src/app/core/_models/auditorium';
import { selectReferencedObjects } from 'src/app/core/utilities/store-selectors.utilities';
import {
  selectActiveCinema,
  selectEntities as selectCinemaEntities,
} from '../cinema-store/cinema.selectors';
import {
  selectActiveProjection,
  selectProjections,
} from '../projection-store/projection.selectors';
import * as fromAuditorium from './auditorium.reducer';

export const selectAuditoriumState =
  createFeatureSelector<fromAuditorium.State>(
    fromAuditorium.auditoriumFeatureKey,
  );

const { selectEntities: selectEntitiesProjection, selectAll } =
  fromAuditorium.auditoriumAdapter.getSelectors();

export const selectAuditoriumEntities = createSelector(
  selectAuditoriumState,
  selectEntitiesProjection,
);

export const selectAuditoriums = createSelector(
  selectAuditoriumState,
  selectAll,
);

export const selectActiveAuditoriumId = createSelector(
  selectAuditoriumState,
  (state) => state.activeAuditoriumId,
);

export const selectActiveAuditorium = createSelector(
  selectAuditoriumEntities,
  selectActiveAuditoriumId,
  (entities, id): Auditorium | undefined => (id ? entities[id] : undefined),
);

export const selectAuditoriumLoading = createSelector(
  selectAuditoriumState,
  (state) => state.loadingStates.loadingAuditorium,
);

/** The cinema the active auditorium belongs to. */
export const selectActiveAuditoriumCinema = createSelector(
  selectActiveAuditorium,
  selectCinemaEntities,
  (auditorium, cinemas) =>
    auditorium?.cinemaRef ? cinemas[auditorium.cinemaRef] : undefined,
);

/** Screenings that took place in the active auditorium. */
export const selectActiveAuditoriumProjections = createSelector(
  selectActiveAuditorium,
  selectProjections,
  (auditorium, projections) =>
    auditorium
      ? projections.filter((p) => p.auditoriumRef === auditorium.id)
      : [],
);

/** Auditoriums of the active cinema. */
export const selectCinemaAuditoriums = createSelector(
  selectActiveCinema,
  selectAuditoriums,
  (cinema, auditoriums): Auditorium[] =>
    cinema
      ? auditoriums.filter(
          (a) =>
            a.cinemaRef === cinema.id || cinema.auditoriumRefs?.includes(a.id),
        )
      : [],
);

/** The auditorium the active projection was screened in. */
export const selectActiveProjectionAuditorium = createSelector(
  selectActiveProjection,
  selectAuditoriumEntities,
  (projection, auditoriums) =>
    projection?.auditoriumRef
      ? auditoriums[projection.auditoriumRef]
      : undefined,
);

/** Auditoriums referenced by the given ids, e.g. a cinema's auditoriumRefs. */
export const selectAuditoriumsByIds = (ids: string[]) =>
  createSelector(selectAuditoriums, (auditoriums) =>
    selectReferencedObjects(auditoriums, ids),
  );
