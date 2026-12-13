import {
  CINEMA_AMENITIES,
  CINEMA_TYPES,
} from 'src/app/core/_models/cinema-options';
import { OptionLabelPipe } from './option-label.pipe';

describe('OptionLabelPipe', () => {
  const pipe = new OptionLabelPipe();

  it('should translate a single id', () => {
    expect(pipe.transform('arthouse', CINEMA_TYPES)).toBe('Programmkino');
  });

  it('should join several ids in option order', () => {
    expect(pipe.transform(['cloakroom', 'bar'], CINEMA_AMENITIES)).toBe(
      'Bar, Garderobe',
    );
  });

  it('should return an empty string for empty or unknown values', () => {
    expect(pipe.transform('', CINEMA_TYPES)).toBe('');
    expect(pipe.transform(undefined, CINEMA_TYPES)).toBe('');
    expect(pipe.transform('nope', CINEMA_TYPES)).toBe('');
  });
});
