import { FieldOption } from 'src/app/shared/form/field-option';

/**
 * Selectable values describing the technical equipment of an auditorium.
 *
 * Every list is the single source of truth for its ids and German labels:
 * the union types below are derived from it, the forms render it, and the
 * detail views translate stored ids back into labels with it.
 */

/** Value of an optional single select that has not been chosen yet. */
export type Unset = '';

/* Analog film projection */

export const FILM_GAUGES = [
  { id: '70mm', label: '70 mm' },
  { id: '35mm', label: '35 mm' },
  { id: '16mm', label: '16 mm' },
  { id: 'super8', label: 'Super 8' },
  { id: '8mm', label: 'Normal 8' },
] as const satisfies readonly FieldOption[];
export type FilmGauge = (typeof FILM_GAUGES)[number]['id'];

export const ASPECT_RATIOS = [
  { id: '1.19', label: '1.19:1 (früher Tonfilm)' },
  { id: '1.33', label: '1.33:1 (Stummfilm)' },
  { id: '1.37', label: '1.37:1 (Academy)' },
  { id: '1.66', label: '1.66:1 (europäische Breitwand)' },
  { id: '1.85', label: '1.85:1 (Flat)' },
  { id: '2.20', label: '2.20:1 (70 mm)' },
  { id: '2.39', label: '2.39:1 (Scope, anamorph)' },
] as const satisfies readonly FieldOption[];
export type AspectRatio = (typeof ASPECT_RATIOS)[number]['id'];

export const FILM_PROJECTION_MODES = [
  { id: 'changeover', label: 'Überblendbetrieb (2 Projektoren)' },
  { id: 'platter', label: 'Tellerbetrieb' },
  { id: 'single', label: 'Einzelprojektor mit Aktwechsel' },
] as const satisfies readonly FieldOption[];
export type FilmProjectionMode = (typeof FILM_PROJECTION_MODES)[number]['id'];

export const FILM_LIGHT_SOURCES = [
  { id: 'xenon', label: 'Xenon' },
  { id: 'carbon-arc', label: 'Kohlebogen' },
  { id: 'halogen', label: 'Halogen' },
  { id: 'led', label: 'LED' },
] as const satisfies readonly FieldOption[];
export type FilmLightSource = (typeof FILM_LIGHT_SOURCES)[number]['id'];

export const FILM_SOUND_FORMATS = [
  { id: 'optical-mono', label: 'Lichtton mono' },
  { id: 'dolby-a', label: 'Dolby A (Lichtton)' },
  { id: 'dolby-sr', label: 'Dolby SR (Lichtton)' },
  { id: 'magnetic', label: 'Magnetton' },
  { id: 'double-head', label: 'Zweiband (separater Ton)' },
  { id: 'dolby-digital', label: 'Dolby Digital (SR-D)' },
  { id: 'dts', label: 'DTS' },
  { id: 'sdds', label: 'SDDS' },
] as const satisfies readonly FieldOption[];
export type FilmSoundFormat = (typeof FILM_SOUND_FORMATS)[number]['id'];

/* Digital projection */

export const DIGITAL_RESOLUTIONS = [
  { id: '2k', label: '2K DCI (2048×1080)' },
  { id: '4k', label: '4K DCI (4096×2160)' },
] as const satisfies readonly FieldOption[];
export type DigitalResolution = (typeof DIGITAL_RESOLUTIONS)[number]['id'];

export const DIGITAL_LIGHT_SOURCES = [
  { id: 'xenon', label: 'Xenon' },
  { id: 'laser-phosphor', label: 'Laser-Phosphor' },
  { id: 'laser-rgb', label: 'RGB-Laser' },
] as const satisfies readonly FieldOption[];
export type DigitalLightSource = (typeof DIGITAL_LIGHT_SOURCES)[number]['id'];

export const THREE_D_SYSTEMS = [
  { id: 'reald', label: 'RealD' },
  { id: 'dolby-3d', label: 'Dolby 3D' },
  { id: 'xpand', label: 'XpanD' },
  { id: 'masterimage', label: 'MasterImage' },
] as const satisfies readonly FieldOption[];
export type ThreeDSystem = (typeof THREE_D_SYSTEMS)[number]['id'];

export const OTHER_PLAYBACK = [
  { id: 'bluray', label: 'Blu-ray' },
  { id: 'dvd', label: 'DVD' },
  { id: 'file', label: 'Videodatei (ProRes/MP4)' },
  { id: 'hdmi', label: 'HDMI-Eingang (Laptop)' },
] as const satisfies readonly FieldOption[];
export type OtherPlayback = (typeof OTHER_PLAYBACK)[number]['id'];

/* Sound */

export const CHANNEL_LAYOUTS = [
  { id: 'mono', label: 'Mono' },
  { id: 'stereo', label: 'Stereo' },
  { id: '5.1', label: '5.1' },
  { id: '7.1', label: '7.1' },
] as const satisfies readonly FieldOption[];
export type ChannelLayout = (typeof CHANNEL_LAYOUTS)[number]['id'];

export const IMMERSIVE_FORMATS = [
  { id: 'dolby-atmos', label: 'Dolby Atmos' },
  { id: 'dts-x', label: 'DTS:X' },
  { id: 'auro-3d', label: 'Auro-3D' },
  { id: 'imax', label: 'IMAX' },
] as const satisfies readonly FieldOption[];
export type ImmersiveFormat = (typeof IMMERSIVE_FORMATS)[number]['id'];

/* Screen */

export const SCREEN_MASKING = [
  { id: 'none', label: 'Keine' },
  { id: 'side', label: 'Seitlich (variable Breite)' },
  { id: 'top', label: 'Oben (variable Höhe)' },
  { id: 'multi', label: '3- oder 4-Wege' },
] as const satisfies readonly FieldOption[];
export type ScreenMasking = (typeof SCREEN_MASKING)[number]['id'];

export const SCREEN_SURFACES = [
  { id: 'matte-white', label: 'Matt weiß' },
  { id: 'silver', label: 'Silber' },
  { id: 'high-gain', label: 'High Gain' },
] as const satisfies readonly FieldOption[];
export type ScreenSurface = (typeof SCREEN_SURFACES)[number]['id'];

/* Seating */

export const SEATING_LAYOUTS = [
  { id: 'flat', label: 'Eben' },
  { id: 'raked', label: 'Ansteigend' },
  { id: 'stadium', label: 'Stadionbestuhlung' },
  { id: 'balcony', label: 'Mit Rang / Balkon' },
] as const satisfies readonly FieldOption[];
export type SeatingLayout = (typeof SEATING_LAYOUTS)[number]['id'];

export const SEAT_TYPES = [
  { id: 'standard', label: 'Standard' },
  { id: 'loge', label: 'Loge' },
  { id: 'pair', label: 'Pärchensitze' },
  { id: 'sofa', label: 'Sofas' },
  { id: 'recliner', label: 'Liegesitze' },
  { id: 'legroom', label: 'Extra-Beinfreiheit' },
  { id: 'tables', label: 'Tische' },
  { id: 'motion', label: 'Bewegungssitze (D-BOX)' },
  { id: '4d', label: '4D mit Effekten' },
] as const satisfies readonly FieldOption[];
export type SeatType = (typeof SEAT_TYPES)[number]['id'];

/* Accessibility & features */

export const AUDITORIUM_ACCESSIBILITY = [
  { id: 'step-free', label: 'Stufenlos erreichbar' },
  { id: 'induction-loop', label: 'Induktionsschleife' },
  { id: 'infrared', label: 'Infrarot-Hörhilfe' },
  { id: 'audio-description', label: 'Audiodeskription über Kopfhörer' },
] as const satisfies readonly FieldOption[];
export type AuditoriumAccessibility =
  (typeof AUDITORIUM_ACCESSIBILITY)[number]['id'];

export const AUDITORIUM_FEATURES = [
  { id: 'piano', label: 'Klavier / Flügel' },
  { id: 'organ', label: 'Kinoorgel' },
  { id: 'stage', label: 'Bühne' },
  { id: 'lectern', label: 'Rednerpult' },
  { id: 'microphones', label: 'Mikrofone / PA' },
  { id: 'stage-lighting', label: 'Bühnenlicht' },
  { id: 'curtain', label: 'Vorhang' },
  { id: 'air-conditioning', label: 'Klimaanlage' },
] as const satisfies readonly FieldOption[];
export type AuditoriumFeature = (typeof AUDITORIUM_FEATURES)[number]['id'];
