import { FieldOption } from 'src/app/shared/form/field-option';
import { FILM_GAUGES } from './auditorium-options';
import { ProjectionCharacter } from './projection-character';

/** The medium a screening was played from. */
export const PROJECTION_FORMATS = [
  ...FILM_GAUGES,
  { id: 'dcp', label: 'DCP' },
  { id: 'video', label: 'Video / Datei' },
] as const satisfies readonly FieldOption[];
export type ProjectionFormat = (typeof PROJECTION_FORMATS)[number]['id'];

export const LANGUAGE_VERSIONS = [
  { id: 'OV', label: 'Originalfassung (OV)' },
  { id: 'OmU', label: 'Original mit Untertiteln (OmU)' },
  { id: 'OmeU', label: 'Original mit englischen Untertiteln (OmeU)' },
  { id: 'DF', label: 'Deutsche Fassung (DF)' },
  { id: 'silent', label: 'Stummfilm' },
] as const satisfies readonly FieldOption[];
export type LanguageVersion = (typeof LANGUAGE_VERSIONS)[number]['id'];

export const PROJECTION_CHARACTERS: readonly FieldOption<ProjectionCharacter>[] =
  [
    { id: ProjectionCharacter.HOMMAGE, label: 'Hommage' },
    { id: ProjectionCharacter.RETROSPECTIVE, label: 'Retrospektive' },
    { id: ProjectionCharacter.PREMIERE, label: 'Premiere' },
    { id: ProjectionCharacter.RESTORATION, label: 'Restaurierung' },
    { id: ProjectionCharacter.LIVE_MUSIC, label: 'Mit Livemusik' },
  ];
