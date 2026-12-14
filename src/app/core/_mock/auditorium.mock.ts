import { uniqueId } from 'lodash-es';
import { Auditorium, emptyAuditorium } from '../_models/auditorium';
import { DeepPartial } from '../_models/deep-partial.type';
import { mockNumber, pickRandom } from '../utilities/mock-data';

/**
 * A typical kind of auditorium. Each profile describes a plausible,
 * internally consistent set of equipment (a 70 mm booth has magnetic and
 * DTS sound readers, a multiplex hall has no film projector, ...).
 */
interface AuditoriumProfile {
  titles: string[];
  text: string;
  seats: [min: number, max: number];
  build: () => Omit<Auditorium, 'id' | 'title' | 'text' | 'images'>;
}

const PROFILES: AuditoriumProfile[] = [
  {
    titles: ['Großer Saal', 'Palast', 'Saal 1'],
    text: 'Großer Premierensaal mit gekrümmter Leinwand und 70-mm-Anlage im Überblendbetrieb.',
    seats: [380, 720],
    build: () => ({
      ...emptyAuditorium(),
      screen: {
        widthM: pickRandom([14, 16, 18.5]),
        heightM: pickRandom([6.2, 7, 8]),
        nativeAspect: '2.20',
        masking: 'multi',
        surface: 'matte-white',
        perforated: true,
        curved: true,
      },
      film: {
        gauges: ['70mm', '35mm'],
        projectorCount: 2,
        projectorModel: 'Philips DP70',
        mode: 'changeover',
        lightSource: 'xenon',
        aspectRatios: ['1.37', '1.66', '1.85', '2.20', '2.39'],
        soundFormats: [
          'optical-mono',
          'dolby-sr',
          'magnetic',
          'dolby-digital',
          'dts',
        ],
        variableSpeed: false,
        nitrate: false,
      },
      digital: {
        resolution: '4k',
        lightSource: 'laser-rgb',
        projectorModel: 'Christie CP4440-RGB',
        threeD: [],
        hfr: true,
        otherPlayback: ['bluray', 'hdmi'],
      },
      sound: {
        channels: '7.1',
        immersive: pickRandom([['dolby-atmos'], []]),
        processor: 'Dolby CP950',
      },
      seating: {
        seats: 0,
        wheelchairSpaces: 4,
        layout: 'balcony',
        seatTypes: ['standard', 'loge'],
      },
      accessibility: ['step-free', 'induction-loop'],
      features: ['curtain', 'stage', 'microphones', 'air-conditioning'],
    }),
  },
  {
    titles: ['Kinemathek', 'Saal 2', 'Filmmuseum'],
    text: 'Repertoire-Saal mit 35- und 16-mm-Projektion, variabler Geschwindigkeit für Stummfilme und Flügel für Live-Begleitung.',
    seats: [120, 260],
    build: () => ({
      ...emptyAuditorium(),
      screen: {
        widthM: pickRandom([8, 10, 10.3]),
        heightM: pickRandom([3.6, 4.2, 4.4]),
        nativeAspect: '2.39',
        masking: 'side',
        surface: 'matte-white',
        perforated: true,
        curved: false,
      },
      film: {
        gauges: ['35mm', '16mm'],
        projectorCount: 2,
        projectorModel: pickRandom(['Kinoton FP30D', 'Ernemann 15']),
        mode: 'changeover',
        lightSource: 'xenon',
        aspectRatios: ['1.19', '1.33', '1.37', '1.66', '1.85', '2.39'],
        soundFormats: [
          'optical-mono',
          'dolby-a',
          'dolby-sr',
          'dolby-digital',
          'double-head',
        ],
        variableSpeed: true,
        nitrate: pickRandom([true, false, false, false]),
      },
      digital: {
        resolution: '2k',
        lightSource: 'xenon',
        projectorModel: 'Barco DP2K-20C',
        threeD: [],
        hfr: false,
        otherPlayback: ['bluray', 'dvd', 'file', 'hdmi'],
      },
      sound: { channels: '5.1', immersive: [], processor: 'Dolby CP650' },
      seating: {
        seats: 0,
        wheelchairSpaces: 2,
        layout: 'raked',
        seatTypes: ['standard'],
      },
      accessibility: ['step-free', 'induction-loop', 'audio-description'],
      features: ['piano', 'lectern', 'microphones', 'curtain'],
    }),
  },
  {
    titles: ['Studio', 'Saal 3', 'Kleiner Saal'],
    text: 'Gemütliches Studio mit 35-mm-Tellerbetrieb und DCP.',
    seats: [50, 110],
    build: () => ({
      ...emptyAuditorium(),
      screen: {
        widthM: pickRandom([5.5, 6, 7]),
        heightM: pickRandom([2.6, 3, 3.2]),
        nativeAspect: '1.85',
        masking: 'top',
        surface: 'matte-white',
        perforated: false,
        curved: false,
      },
      film: {
        gauges: ['35mm'],
        projectorCount: 1,
        projectorModel: pickRandom([
          'Kinoton FP38E',
          'Cinemeccanica Victoria 5',
        ]),
        mode: 'platter',
        lightSource: 'xenon',
        aspectRatios: ['1.85', '2.39'],
        soundFormats: ['dolby-sr', 'dolby-digital'],
        variableSpeed: false,
        nitrate: false,
      },
      digital: {
        resolution: '2k',
        lightSource: 'laser-phosphor',
        projectorModel: 'NEC NC1201L',
        threeD: [],
        hfr: false,
        otherPlayback: ['bluray', 'hdmi'],
      },
      sound: { channels: '5.1', immersive: [], processor: 'Dolby CP750' },
      seating: {
        seats: 0,
        wheelchairSpaces: 1,
        layout: 'raked',
        seatTypes: ['standard', 'pair', 'legroom'],
      },
      accessibility: ['step-free'],
      features: ['air-conditioning'],
    }),
  },
  {
    titles: ['Schmalfilm-Salon', 'Wohnzimmer', 'Saal 4'],
    text: 'Kleiner Salon für 16 mm, Super 8 und Normal 8, mit Sofas und Bar im Raum.',
    seats: [20, 50],
    build: () => ({
      ...emptyAuditorium(),
      screen: {
        widthM: pickRandom([3, 4]),
        heightM: pickRandom([2.2, 2.6]),
        nativeAspect: '1.37',
        masking: 'none',
        surface: 'matte-white',
        perforated: false,
        curved: false,
      },
      film: {
        gauges: ['16mm', 'super8', '8mm'],
        projectorCount: 2,
        projectorModel: 'Bauer P8 / Bauer T610',
        mode: 'single',
        lightSource: 'halogen',
        aspectRatios: ['1.33', '1.37'],
        soundFormats: ['optical-mono', 'magnetic'],
        variableSpeed: true,
        nitrate: false,
      },
      digital: {
        ...emptyAuditorium().digital,
        otherPlayback: ['bluray', 'file', 'hdmi'],
      },
      sound: { channels: 'stereo', immersive: [], processor: '' },
      seating: {
        seats: 0,
        wheelchairSpaces: 0,
        layout: 'flat',
        seatTypes: ['sofa', 'tables'],
      },
      accessibility: [],
      features: ['piano'],
    }),
  },
  {
    titles: ['Saal 5', 'Premium-Saal', 'Saal 7'],
    text: 'Moderner Saal mit RGB-Laser, 3D und immersivem Ton. Keine Filmprojektion.',
    seats: [180, 420],
    build: () => ({
      ...emptyAuditorium(),
      screen: {
        widthM: pickRandom([16, 18, 22]),
        heightM: pickRandom([6.8, 7.5, 9.2]),
        nativeAspect: '2.39',
        masking: 'none',
        surface: 'silver',
        perforated: true,
        curved: false,
      },
      digital: {
        resolution: '4k',
        lightSource: 'laser-rgb',
        projectorModel: 'Barco SP4K-40',
        threeD: ['reald'],
        hfr: true,
        otherPlayback: ['hdmi'],
      },
      sound: {
        channels: '7.1',
        immersive: pickRandom([['dolby-atmos'], ['dts-x'], ['auro-3d']]),
        processor: 'Dolby IMS3000',
      },
      seating: {
        seats: 0,
        wheelchairSpaces: 6,
        layout: 'stadium',
        seatTypes: pickRandom([
          ['recliner', 'legroom'],
          ['standard', 'motion'],
          ['standard', '4d'],
        ]),
      },
      accessibility: ['step-free', 'infrared', 'audio-description'],
      features: ['air-conditioning'],
    }),
  },
  {
    titles: ['Stummfilmsaal', 'Lichtspielsaal', 'Saal 1'],
    text: 'Historischer Lichtspielsaal mit Kinoorgel, Kohlebogenlampe und Zulassung für Nitratfilm.',
    seats: [160, 320],
    build: () => ({
      ...emptyAuditorium(),
      screen: {
        widthM: pickRandom([7, 8.5]),
        heightM: pickRandom([5.2, 6.2]),
        nativeAspect: '1.37',
        masking: 'side',
        surface: 'matte-white',
        perforated: false,
        curved: false,
      },
      film: {
        gauges: ['35mm'],
        projectorCount: 2,
        projectorModel: 'Ernemann VII B',
        mode: 'changeover',
        lightSource: 'carbon-arc',
        aspectRatios: ['1.19', '1.33', '1.37', '1.66'],
        soundFormats: ['optical-mono'],
        variableSpeed: true,
        nitrate: true,
      },
      sound: { channels: 'mono', immersive: [], processor: '' },
      seating: {
        seats: 0,
        wheelchairSpaces: 2,
        layout: 'balcony',
        seatTypes: ['standard', 'loge'],
      },
      accessibility: ['induction-loop'],
      features: ['organ', 'piano', 'stage', 'curtain', 'stage-lighting'],
    }),
  },
];

/**
 * Create mocked Auditorium.
 *
 * Picks a random equipment profile; any value given overwrites it.
 *
 * @param auditoriumValues: Partial<Auditorium> data to overwrite default values
 *
 * @example mockAuditorium({ title: 'Luru Kinosaal' })
 */
export function mockAuditorium(
  auditoriumValues: DeepPartial<Auditorium> = {},
): Auditorium {
  const profile = pickRandom(PROFILES);
  const equipment = profile.build();
  const defaultValues: Auditorium = {
    ...equipment,
    id: uniqueId('auditorium'),
    createdAt: '2020-10-30T09:32:19.196720000+0000',
    lastModifiedAt: '2020-11-30T10:32:19.196720000+0000',
    title: pickRandom(profile.titles),
    text: profile.text,
    images: [],
    reportRefs: [],
    seating: {
      ...equipment.seating,
      seats: mockNumber(...profile.seats),
    },
  };
  return {
    ...defaultValues,
    ...auditoriumValues,
  } as Auditorium;
}

/**
 * Create mocked list of Auditoriums.
 *
 * @param amount: Length of List
 *
 * @example mockAuditoriums(10)
 */
export function mockAuditoriums(
  amount: number,
  value: DeepPartial<Auditorium> = {},
): Auditorium[] {
  const auditoriums: Auditorium[] = [];
  for (let i = 0; i < amount; i++) {
    auditoriums.push(mockAuditorium(value));
  }
  return auditoriums;
}
