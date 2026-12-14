import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  min,
  required,
} from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import {
  Auditorium,
  AuditoriumCreate,
  emptyAuditorium,
} from 'src/app/core/_models/auditorium';
import {
  ASPECT_RATIOS,
  AUDITORIUM_ACCESSIBILITY,
  AUDITORIUM_FEATURES,
  CHANNEL_LAYOUTS,
  DIGITAL_LIGHT_SOURCES,
  DIGITAL_RESOLUTIONS,
  FILM_GAUGES,
  FILM_LIGHT_SOURCES,
  FILM_PROJECTION_MODES,
  FILM_SOUND_FORMATS,
  IMMERSIVE_FORMATS,
  OTHER_PLAYBACK,
  SCREEN_MASKING,
  SCREEN_SURFACES,
  SEAT_TYPES,
  SEATING_LAYOUTS,
  THREE_D_SYSTEMS,
} from 'src/app/core/_models/auditorium-options';
import { GenericContentFormComponent } from 'src/app/core/generics/generic-content-form.component';
import { FieldOption, FORM_CONTROLS } from 'src/app/shared/form';

/**
 * Create/edit form of an auditorium. One fieldset per equipment group
 * (screen, film, digital, sound, seating); the detail fields of film and
 * digital projection only appear once the auditorium has that kind of
 * projection.
 */
@Component({
  selector: 'app-auditorium-form',
  templateUrl: './auditorium-form.component.html',
  styleUrls: ['./auditorium-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, RouterLink, ...FORM_CONTROLS],
})
export class AuditoriumFormComponent extends GenericContentFormComponent<
  Auditorium,
  AuditoriumCreate
> {
  /** Cinemas the auditorium can belong to. */
  readonly cinemaOptions = input<readonly FieldOption[]>([]);
  /** Preselected cinema in create mode, e.g. from the cinema page. */
  readonly cinemaRef = input<string>();

  protected readonly options = {
    aspectRatios: ASPECT_RATIOS,
    accessibility: AUDITORIUM_ACCESSIBILITY,
    features: AUDITORIUM_FEATURES,
    channels: CHANNEL_LAYOUTS,
    digitalLightSources: DIGITAL_LIGHT_SOURCES,
    resolutions: DIGITAL_RESOLUTIONS,
    gauges: FILM_GAUGES,
    filmLightSources: FILM_LIGHT_SOURCES,
    modes: FILM_PROJECTION_MODES,
    filmSoundFormats: FILM_SOUND_FORMATS,
    immersive: IMMERSIVE_FORMATS,
    otherPlayback: OTHER_PLAYBACK,
    masking: SCREEN_MASKING,
    surfaces: SCREEN_SURFACES,
    seatTypes: SEAT_TYPES,
    layouts: SEATING_LAYOUTS,
    threeD: THREE_D_SYSTEMS,
  };

  protected readonly model = this.createModel<AuditoriumCreate>(() => ({
    ...emptyAuditorium(),
    cinemaRef: this.cinemaRef() ?? '',
  }));

  protected readonly auditoriumForm = form(
    this.model,
    (path) => {
      required(path.title, { message: 'Bitte einen Namen eingeben.' });
      required(path.cinemaRef, { message: 'Bitte ein Kino wählen.' });
      min(path.screen.widthM, 0, { message: 'Bitte keine negative Breite.' });
      min(path.screen.heightM, 0, { message: 'Bitte keine negative Höhe.' });
      min(path.film.projectorCount, 0, {
        message: 'Bitte keine negative Anzahl.',
      });
      min(path.seating.seats, 0, {
        message: 'Die Anzahl der Sitze darf nicht negativ sein.',
      });
      min(path.seating.wheelchairSpaces, 0, {
        message: 'Bitte keine negative Anzahl.',
      });
    },
    {
      submission: {
        action: async (field) => {
          this.submitEvent.emit(field().value());
        },
      },
    },
  );

  protected readonly hasFilm = computed(
    () => this.auditoriumForm.film.gauges().value().length > 0,
  );

  protected readonly hasDigital = computed(
    () => !!this.auditoriumForm.digital.resolution().value(),
  );
}
