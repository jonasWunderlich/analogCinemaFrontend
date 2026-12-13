import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A row of small labels for the key facts of a cinema or auditorium. */
@Component({
  selector: 'app-equipment-badges',
  templateUrl: './equipment-badges.component.html',
  styleUrl: './equipment-badges.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EquipmentBadgesComponent {
  readonly items = input<readonly string[] | null | undefined>([]);
  /** Accessible name of the list, e.g. "Ausstattung". */
  readonly label = input('Ausstattung');
  /** `onImage` renders the badges for a dark photo background. */
  readonly variant = input<'default' | 'onImage'>('default');
}
