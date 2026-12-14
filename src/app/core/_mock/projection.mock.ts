import { uniqueId } from 'lodash-es';
import { Auditorium } from '../_models/auditorium';
import { DeepPartial } from '../_models/deep-partial.type';
import { Projection } from '../_models/projection';
import { ProjectionCharacter } from '../_models/projection-character';
import {
  LANGUAGE_VERSIONS,
  ProjectionFormat,
} from '../_models/projection-options';
import {
  addDays,
  getRandomSubarray,
  mockNumber,
  pickRandom,
  randomDate,
  sortByISODate,
} from '../utilities/mock-data';
import { MOCKED_PROJECTION_NAMES, MOCKED_TMDBIDS } from './constants';

const PROJECTION_DEFAULT_VALUES: Projection = {
  id: '0',
  createdAt: '2020-10-30T09:32:19.196720000+0000',
  lastModifiedAt: '2020-11-30T10:32:19.196720000+0000',
  title: 'Time and Tide',
  date: randomDate(new Date(), new Date(2023, 6, 0)).toJSON(),
  tmdb: MOCKED_TMDBIDS[0],
  text: `Have you drained your bladder? Are you free? Because if you haven't it will only come out later. I'm giving you some information that your bodily fluids may penetrate your clothing fibre's without warning.
  When you get lost in your imaginatory vagueness, your foresight will become a nimble vagrant.`,
  agent: 'Lorem Ipsum',
  black: false,
};

/**
 * Create mocked Projection.
 *
 * Simple creation of Projection that only needs the most basic information.
 * All data is filled with PROJECTION_DEFAULT_VALUES and mock values.
 *
 * @param projectionValues: Partial<Projection> data to overwrite default values
 *
 * @example mockProjection({name: 'Hofbauer Kongress'})
 */
export function mockProjection(
  projectionValues: DeepPartial<Projection>,
): Projection {
  const id = uniqueId();
  const date = randomDate(new Date(), new Date(2023, 12, 0));
  const defaultValues: Projection = {
    id,
    createdAt: PROJECTION_DEFAULT_VALUES.createdAt,
    lastModifiedAt: PROJECTION_DEFAULT_VALUES.lastModifiedAt,
    title: pickRandom(MOCKED_PROJECTION_NAMES),
    date: date.toJSON(),
    tmdb: pickRandom(MOCKED_TMDBIDS),
    text: PROJECTION_DEFAULT_VALUES.text,
    agent: PROJECTION_DEFAULT_VALUES.agent,
    black: pickRandom([true, false]) || false,
    character: getRandomSubarray(
      Object.values(ProjectionCharacter),
      pickRandom([0, 0, 1, 2]),
    ),
    version: pickRandom(LANGUAGE_VERSIONS).id,
    printSource: pickRandom(MOCKED_PRINT_SOURCES),
  };
  return {
    ...defaultValues,
    ...projectionValues,
  } as Projection;
}

const MOCKED_PRINT_SOURCES = [
  'Archivkopie',
  'Verleihkopie',
  'Sammlerkopie',
  'Kinematheksbestand',
  'Restaurierte Kopie',
];

/**
 * Fills the technical fields of a projection so that they fit the given
 * auditorium: a film print in a gauge the booth can project (preferring
 * film over DCP), with one of its aspect ratios and sound formats.
 */
export function fitProjectionToAuditorium(
  projection: Projection,
  auditorium: Auditorium,
): Projection {
  const formats: ProjectionFormat[] = [
    ...auditorium.film.gauges,
    ...auditorium.film.gauges,
    ...(auditorium.digital.resolution ? (['dcp'] as const) : []),
  ];
  const format = formats.length ? pickRandom(formats) : 'video';
  const isFilm = auditorium.film.gauges.some((gauge) => gauge === format);
  return {
    ...projection,
    auditoriumRef: auditorium.id,
    format,
    aspectRatio:
      isFilm && auditorium.film.aspectRatios.length
        ? pickRandom(auditorium.film.aspectRatios)
        : '',
    soundFormat:
      isFilm && auditorium.film.soundFormats.length
        ? pickRandom(auditorium.film.soundFormats)
        : '',
  };
}

/**
 * Create mocked list of Projections.
 *
 * Simple creation of Projection list that only needs the most basic information.
 * All data is filled with PROJECTION_DEFAULT_VALUES and mock values.
 *
 * @param amount: Length of List
 * @param date: The starting Date of projections
 * @param length: the count of days the projections days span to
 *
 * @example mockProjections(10)
 */
export function mockProjections(
  amount: number,
  date: Date,
  length: number,
  cinemaRef?: string,
): Projection[] {
  const projections: Projection[] = [];
  for (let i = 0; i < amount; i++) {
    projections.push(
      mockProjection({
        date: addDays(date, mockNumber(0, length)).toJSON(),
        cinemaRef: cinemaRef,
      }),
    );
  }
  return projections.sort((a, b) => sortByISODate(a.date, b.date));
}
