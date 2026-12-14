import { buildRefrencedApiMocks } from './build-referenced-mocks';

describe('buildRefrencedApiMocks', () => {
  const mocks = buildRefrencedApiMocks();

  it('should link every auditorium to an existing cinema', () => {
    const cinemaIds = new Set(mocks.cinemas.map((c) => c.id));
    const referenced = mocks.auditoriums.filter((a) =>
      cinemaIds.has(a.cinemaRef),
    );
    expect(referenced.length).toBeGreaterThan(0);
    for (const cinema of mocks.cinemas) {
      for (const ref of cinema.auditoriumRefs) {
        expect(mocks.auditoriums.find((a) => a.id === ref)?.cinemaRef).toBe(
          cinema.id,
        );
      }
    }
  });

  it('should only plan prints the auditorium can play', () => {
    const auditoriums = new Map(mocks.auditoriums.map((a) => [a.id, a]));
    for (const projection of mocks.projections) {
      const auditorium = auditoriums.get(projection.auditoriumRef ?? '');
      expect(auditorium?.cinemaRef).toBe(projection.cinemaRef);
      const format = projection.format;
      if (format === 'dcp') {
        expect(auditorium?.digital.resolution).toBeTruthy();
      } else if (format !== 'video') {
        expect(auditorium?.film.gauges).toContain(format);
      }
    }
  });
});
