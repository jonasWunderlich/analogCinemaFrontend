import { Pipe, PipeTransform } from '@angular/core';
import {
  optionLabel,
  optionLabels,
} from 'src/app/core/utilities/equipment.utilities';
import { FieldOption } from 'src/app/shared/form/field-option';

/**
 * Translates stored option ids into their labels.
 *
 * @example {{ cinema.type | optionLabel: cinemaTypes }}
 * @example {{ cinema.amenities | optionLabel: amenities }} → "Bar, Garderobe"
 */
@Pipe({ name: 'optionLabel' })
export class OptionLabelPipe implements PipeTransform {
  transform(
    value: string | readonly string[] | null | undefined,
    options: readonly FieldOption[],
  ): string {
    if (Array.isArray(value)) {
      return optionLabels(options, value).join(', ');
    }
    return optionLabel(options, value as string | null | undefined) ?? '';
  }
}
