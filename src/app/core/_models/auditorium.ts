import {
  AspectRatio,
  AuditoriumAccessibility,
  AuditoriumFeature,
  ChannelLayout,
  DigitalLightSource,
  DigitalResolution,
  FilmGauge,
  FilmLightSource,
  FilmProjectionMode,
  FilmSoundFormat,
  ImmersiveFormat,
  OtherPlayback,
  ScreenMasking,
  ScreenSurface,
  SeatingLayout,
  SeatType,
  ThreeDSystem,
  Unset,
} from './auditorium-options';

export interface AuditoriumScreen {
  /** Width in metres, 0 = unknown. */
  widthM: number;
  /** Height in metres, 0 = unknown. */
  heightM: number;
  /** The aspect ratio that fills the whole screen. */
  nativeAspect: AspectRatio | Unset;
  masking: ScreenMasking | Unset;
  surface: ScreenSurface | Unset;
  /** Perforated screen with speakers behind it. */
  perforated: boolean;
  curved: boolean;
}

export interface AuditoriumFilmProjection {
  /** Film gauges the booth can project; empty = no film projection. */
  gauges: FilmGauge[];
  projectorCount: number;
  /** Free text, e.g. "Philips DP70". */
  projectorModel: string;
  mode: FilmProjectionMode | Unset;
  lightSource: FilmLightSource | Unset;
  /** Aspect ratios with matching aperture plates and lenses. */
  aspectRatios: AspectRatio[];
  /** Soundtracks on the print the booth can read. */
  soundFormats: FilmSoundFormat[];
  /** Variable speed for silent films. */
  variableSpeed: boolean;
  /** Approved for nitrate film. */
  nitrate: boolean;
}

export interface AuditoriumDigitalProjection {
  /** DCI resolution; unset = no DCP playback. */
  resolution: DigitalResolution | Unset;
  lightSource: DigitalLightSource | Unset;
  projectorModel: string;
  threeD: ThreeDSystem[];
  /** High frame rate (48/60 fps). */
  hfr: boolean;
  otherPlayback: OtherPlayback[];
}

export interface AuditoriumSound {
  channels: ChannelLayout | Unset;
  immersive: ImmersiveFormat[];
  /** Free text, e.g. "Dolby CP650". */
  processor: string;
}

export interface AuditoriumSeating {
  seats: number;
  wheelchairSpaces: number;
  layout: SeatingLayout | Unset;
  seatTypes: SeatType[];
}

export interface AuditoriumCreate {
  title: string;
  text: string;
  cinemaRef: string;
  screen: AuditoriumScreen;
  film: AuditoriumFilmProjection;
  digital: AuditoriumDigitalProjection;
  sound: AuditoriumSound;
  seating: AuditoriumSeating;
  accessibility: AuditoriumAccessibility[];
  features: AuditoriumFeature[];
}

export interface Auditorium extends AuditoriumCreate {
  id: string;
  createdAt?: string;
  lastModifiedAt?: string;
  images: string[];
  reportRefs?: string[];
}

/** A fully defined, empty auditorium; base for forms and mocks. */
export function emptyAuditorium(): AuditoriumCreate {
  return {
    title: '',
    text: '',
    cinemaRef: '',
    screen: {
      widthM: 0,
      heightM: 0,
      nativeAspect: '',
      masking: '',
      surface: '',
      perforated: false,
      curved: false,
    },
    film: {
      gauges: [],
      projectorCount: 0,
      projectorModel: '',
      mode: '',
      lightSource: '',
      aspectRatios: [],
      soundFormats: [],
      variableSpeed: false,
      nitrate: false,
    },
    digital: {
      resolution: '',
      lightSource: '',
      projectorModel: '',
      threeD: [],
      hfr: false,
      otherPlayback: [],
    },
    sound: {
      channels: '',
      immersive: [],
      processor: '',
    },
    seating: {
      seats: 0,
      wheelchairSpaces: 0,
      layout: '',
      seatTypes: [],
    },
    accessibility: [],
    features: [],
  };
}
