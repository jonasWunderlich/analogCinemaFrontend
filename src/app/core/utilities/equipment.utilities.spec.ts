import { Auditorium, emptyAuditorium } from '../_models/auditorium';
import { FILM_GAUGES } from '../_models/auditorium-options';
import {
  auditoriumHighlights,
  auditoriumSheet,
  filmGaugesOf,
  optionLabels,
  screenSize,
} from './equipment.utilities';

function auditorium(changes: Partial<Auditorium> = {}): Auditorium {
  return { ...emptyAuditorium(), id: 'a', images: [], ...changes };
}

describe('equipment utilities', () => {
  const base = emptyAuditorium();
  const grand = auditorium({
    screen: { ...base.screen, widthM: 16, heightM: 7, nativeAspect: '2.20' },
    film: {
      ...base.film,
      gauges: ['35mm', '70mm'],
      soundFormats: ['dts', 'magnetic'],
    },
    digital: { ...base.digital, resolution: '4k', lightSource: 'laser-rgb' },
    sound: { ...base.sound, channels: '7.1', immersive: ['dolby-atmos'] },
    seating: { ...base.seating, seats: 450 },
  });

  it('should list labels in option order', () => {
    expect(optionLabels(FILM_GAUGES, ['16mm', '70mm'])).toEqual([
      '70 mm',
      '16 mm',
    ]);
  });

  it('should format the screen size the German way', () => {
    expect(screenSize(grand)).toBe('16 × 7 m');
    expect(screenSize(auditorium())).toBeUndefined();
  });

  it('should summarise an auditorium in a few highlights', () => {
    expect(auditoriumHighlights(grand)).toEqual([
      '70 mm',
      '35 mm',
      '4K DCI · RGB-Laser',
      'Magnetton',
      'DTS',
      'Dolby Atmos',
      '16 × 7 m (2.20:1)',
      '450 Plätze',
    ]);
  });

  it('should collect the film gauges of a house, widest first', () => {
    const small = auditorium({ film: { ...base.film, gauges: ['16mm'] } });
    expect(filmGaugesOf([small, grand])).toEqual(['70mm', '35mm', '16mm']);
  });

  it('should leave out empty sheet sections', () => {
    const titles = auditoriumSheet(auditorium()).map((s) => s.title);
    expect(titles).toEqual(['Filmprojektion', 'Digitalprojektion']);
  });
});
