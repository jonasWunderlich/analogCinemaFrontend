import { AspectRatio, FilmSoundFormat, Unset } from './auditorium-options';
import { ProjectionCharacter } from './projection-character';
import { LanguageVersion, ProjectionFormat } from './projection-options';

export interface ProjectionCreate {
  title: string;
  text: string;
  date: string;
  tmdb?: string;
  character?: ProjectionCharacter[];
  black?: boolean;
  agent?: string;

  /** The medium the screening is played from. */
  format?: ProjectionFormat | Unset;
  aspectRatio?: AspectRatio | Unset;
  soundFormat?: FilmSoundFormat | Unset;
  version?: LanguageVersion | Unset;
  /** Where the print comes from: archive or distributor. */
  printSource?: string;

  cinemaRef?: string;
  auditoriumRef?: string;
  eventRef?: string;
}

export interface Projection extends ProjectionCreate {
  id: string;
  createdAt?: string;
  lastModifiedAt?: string;
  images?: string[];
  reportRefs?: string[];
}
