import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { Auditorium } from 'src/app/core/_models/auditorium';
import {
  ASPECT_RATIOS,
  FILM_GAUGES,
  FILM_SOUND_FORMATS,
} from 'src/app/core/_models/auditorium-options';
import { Projection, ProjectionCreate } from 'src/app/core/_models/projection';
import { ProjectionCharacter } from 'src/app/core/_models/projection-character';
import {
  LANGUAGE_VERSIONS,
  PROJECTION_CHARACTERS,
  PROJECTION_FORMATS,
} from 'src/app/core/_models/projection-options';
import { GenericContentFormComponent } from 'src/app/core/generics/generic-content-form.component';
import { optionLabel } from 'src/app/core/utilities/equipment.utilities';
import { FieldOption, FORM_CONTROLS } from 'src/app/shared/form';

interface ProjectionFormModel {
  title: string;
  date: string;
  tmdb: string;
  black: boolean;
  agent: string;
  text: string;
  character: ProjectionCharacter[];
  format: NonNullable<ProjectionCreate['format']>;
  aspectRatio: NonNullable<ProjectionCreate['aspectRatio']>;
  soundFormat: NonNullable<ProjectionCreate['soundFormat']>;
  version: NonNullable<ProjectionCreate['version']>;
  printSource: string;
  cinemaRef: string;
  auditoriumRef: string;
  eventRef: string;
}

@Component({
  selector: 'app-projection-form',
  templateUrl: './projection-form.component.html',
  styleUrls: ['./projection-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, RouterLink, ...FORM_CONTROLS],
})
export class ProjectionFormComponent extends GenericContentFormComponent<
  Projection,
  ProjectionCreate
> {
  readonly cinemaOptions = input<readonly FieldOption[]>([]);
  readonly auditoriums = input<readonly Auditorium[]>([]);
  readonly eventOptions = input<readonly FieldOption[]>([]);

  protected readonly options = {
    formats: PROJECTION_FORMATS,
    aspectRatios: ASPECT_RATIOS,
    soundFormats: FILM_SOUND_FORMATS,
    versions: LANGUAGE_VERSIONS,
    characters: PROJECTION_CHARACTERS,
  };

  protected readonly model = this.createModel<ProjectionFormModel>({
    title: '',
    date: new Date().toJSON(),
    tmdb: '',
    black: false,
    agent: '',
    text: '',
    character: [],
    format: '',
    aspectRatio: '',
    soundFormat: '',
    version: '',
    printSource: '',
    cinemaRef: '',
    auditoriumRef: '',
    eventRef: '',
  });

  protected readonly projectionForm = form(
    this.model,
    (path) => {
      required(path.title, { message: 'Bitte einen Filmtitel eingeben.' });
      required(path.date, { message: 'Bitte ein Datum wählen.' });
    },
    {
      submission: {
        action: async (field) => {
          this.submitEvent.emit(field().value());
        },
      },
    },
  );

  /** Auditoriums of the chosen cinema. */
  protected readonly auditoriumOptions = computed((): FieldOption[] => {
    const cinemaRef = this.projectionForm.cinemaRef().value();
    return this.auditoriums()
      .filter((a) => a.cinemaRef === cinemaRef)
      .map((a) => ({ id: a.id, label: a.title }));
  });

  protected readonly isFilm = computed(() => {
    const format = this.projectionForm.format().value();
    return FILM_GAUGES.some((gauge) => gauge.id === format);
  });

  /** Warns when the chosen print cannot be played in the chosen auditorium. */
  protected readonly formatWarning = computed(() => {
    const format = this.projectionForm.format().value();
    const auditoriumRef = this.projectionForm.auditoriumRef().value();
    const auditorium = this.auditoriums().find((a) => a.id === auditoriumRef);
    if (!format || !auditorium) return undefined;
    const playable =
      format === 'dcp'
        ? !!auditorium.digital.resolution
        : format === 'video' ||
          auditorium.film.gauges.some((gauge) => gauge === format);
    return playable
      ? undefined
      : `${auditorium.title} kann laut Datenblatt kein ${optionLabel(PROJECTION_FORMATS, format)} spielen.`;
  });
}
