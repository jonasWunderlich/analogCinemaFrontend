import { mergeDefined } from './generic-content-form.component';

describe('mergeDefined', () => {
  it('should take only known keys and keep defaults for null/undefined', () => {
    const result = mergeDefined({ title: '', city: 'Leipzig', seats: 0 }, {
      title: 'Kino',
      city: undefined,
      seats: null as unknown as number,
      id: 'x',
    } as never);
    expect(result).toEqual({ title: 'Kino', city: 'Leipzig', seats: 0 });
  });

  it('should merge nested groups key by key and replace arrays', () => {
    const result = mergeDefined(
      { screen: { widthM: 0, curved: false }, gauges: ['35mm'] },
      { screen: { widthM: 10 }, gauges: ['70mm', '16mm'] } as never,
    );
    expect(result).toEqual({
      screen: { widthM: 10, curved: false },
      gauges: ['70mm', '16mm'],
    });
  });
});
