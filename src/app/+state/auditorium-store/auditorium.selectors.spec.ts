import { mockAuditorium } from 'src/app/core/_mock/auditorium.mock';
import { mockCinema } from 'src/app/core/_mock/cinema.mock';
import { mockProjection } from 'src/app/core/_mock/projection.mock';
import {
  selectActiveAuditoriumCinema,
  selectActiveAuditoriumProjections,
  selectCinemaAuditoriums,
} from './auditorium.selectors';

describe('Auditorium Selectors', () => {
  const cinema = mockCinema({ id: 'c1', auditoriumRefs: ['a1'] });
  const a1 = mockAuditorium({ id: 'a1', cinemaRef: 'c1' });
  const a2 = mockAuditorium({ id: 'a2', cinemaRef: 'c2' });

  it('should select the auditoriums of the active cinema', () => {
    expect(selectCinemaAuditoriums.projector(cinema, [a1, a2])).toEqual([a1]);
    expect(selectCinemaAuditoriums.projector(undefined, [a1, a2])).toEqual([]);
  });

  it('should select the cinema of the active auditorium', () => {
    expect(selectActiveAuditoriumCinema.projector(a1, { c1: cinema })).toBe(
      cinema,
    );
  });

  it('should select the screenings of the active auditorium', () => {
    const inA1 = mockProjection({ id: 'p1', auditoriumRef: 'a1' });
    const inA2 = mockProjection({ id: 'p2', auditoriumRef: 'a2' });
    expect(
      selectActiveAuditoriumProjections.projector(a1, [inA1, inA2]),
    ).toEqual([inA1]);
  });
});
