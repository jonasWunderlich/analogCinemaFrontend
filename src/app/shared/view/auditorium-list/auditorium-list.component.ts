import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auditorium } from 'src/app/core/_models/auditorium';
import { auditoriumHighlights } from 'src/app/core/utilities/equipment.utilities';
import { EquipmentBadgesComponent } from '../equipment-badges/equipment-badges.component';

/** Auditoriums of a cinema, each with its key equipment as badges. */
@Component({
  selector: 'app-auditorium-list',
  templateUrl: './auditorium-list.component.html',
  styleUrls: ['./auditorium-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, EquipmentBadgesComponent],
})
export class AuditoriumListComponent {
  readonly auditoriums = input<Auditorium[] | null | undefined>([]);

  protected readonly items = computed(() =>
    (this.auditoriums() ?? []).map((auditorium) => ({
      auditorium,
      highlights: auditoriumHighlights(auditorium),
    })),
  );
}
