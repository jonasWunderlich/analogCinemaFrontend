import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { Auditorium } from 'src/app/core/_models/auditorium';
import { auditoriumSheet } from 'src/app/core/utilities/equipment.utilities';

/** The technical data sheet of an auditorium, one block per equipment group. */
@Component({
  selector: 'app-auditorium-sheet',
  templateUrl: './auditorium-sheet.component.html',
  styleUrl: './auditorium-sheet.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditoriumSheetComponent {
  readonly auditorium = input.required<Auditorium>();

  protected readonly sections = computed(() =>
    auditoriumSheet(this.auditorium()),
  );
}
