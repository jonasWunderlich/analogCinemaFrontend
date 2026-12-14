import { mockAuditorium } from 'src/app/core/_mock/auditorium.mock';
import { enteredAuditoriumDetails } from 'src/app/features/auditorium/auditorium-details/auditorium-details.actions';
import { triggerAuditoriumRemoval } from 'src/app/features/auditorium/auditorium.actions';
import * as AuditoriumActions from './auditorium.actions';
import { initialState, reducer } from './auditorium.reducer';

describe('Auditorium Reducer', () => {
  it('should return the initial state for an unknown action', () => {
    expect(reducer(undefined, { type: 'unknown' })).toBe(initialState);
  });

  it('should store loaded auditoriums', () => {
    const auditorium = mockAuditorium({ id: 'a1' });
    const state = reducer(
      reducer(initialState, AuditoriumActions.loadAuditoriums()),
      AuditoriumActions.loadAuditoriumsSucceeded({ auditoriums: [auditorium] }),
    );
    expect(state.entities['a1']).toEqual(auditorium);
    expect(state.loadingStates.loadingAuditoriums).toBe(false);
  });

  it('should remember the active auditorium', () => {
    const state = reducer(initialState, enteredAuditoriumDetails({ id: 'a1' }));
    expect(state.activeAuditoriumId).toBe('a1');
    expect(state.loadingStates.loadingAuditorium).toBe(true);
  });

  it('should remove a deleted auditorium', () => {
    const loaded = reducer(
      initialState,
      AuditoriumActions.loadAuditoriumsSucceeded({
        auditoriums: [mockAuditorium({ id: 'a1' })],
      }),
    );
    const deleting = reducer(loaded, triggerAuditoriumRemoval('a1'));
    expect(deleting.loadingStates.deleteAuditorium).toBe(true);
    const state = reducer(
      deleting,
      AuditoriumActions.deleteAuditoriumSucceeded({ id: 'a1' }),
    );
    expect(state.ids).toEqual([]);
  });
});
