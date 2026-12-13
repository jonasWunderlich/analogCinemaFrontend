import { makeEnvironmentProviders } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { AuditoriumEffects } from './auditorium.effects';
import * as fromAuditorium from './auditorium.reducer';

export function provideAuditoriumStore() {
  return makeEnvironmentProviders([
    provideState(fromAuditorium.auditoriumFeatureKey, fromAuditorium.reducer),
    provideEffects(AuditoriumEffects),
  ]);
}
