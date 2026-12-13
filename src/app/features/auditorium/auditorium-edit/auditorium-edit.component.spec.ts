import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { of } from 'rxjs';
import { selectActiveAuditorium } from 'src/app/+state/auditorium-store/auditorium.selectors';
import { selectCinemas } from 'src/app/+state/cinema-store/cinema.selectors';
import { mockAuditorium } from 'src/app/core/_mock/auditorium.mock';
import { AuditoriumService } from 'src/app/features/auditorium/auditorium.service';
import { getByLabel } from 'src/testing/form-test-helpers';
import { enteredAuditoriumEdit } from './auditorium-edit.actions';
import { AuditoriumEditComponent } from './auditorium-edit.component';

describe('AuditoriumEditComponent', () => {
  let fixture: ComponentFixture<AuditoriumEditComponent>;
  let store: MockStore;
  const auditorium = mockAuditorium({ id: 'a1', title: 'Großer Saal' });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumEditComponent],
      providers: [
        provideRouter([]),
        provideMockStore({
          selectors: [
            { selector: selectActiveAuditorium, value: auditorium },
            { selector: selectCinemas, value: [] },
          ],
        }),
        AuditoriumService,
        { provide: ActivatedRoute, useValue: { params: of({ id: 'a1' }) } },
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    vi.spyOn(store, 'dispatch');
    fixture = TestBed.createComponent(AuditoriumEditComponent);
    fixture.detectChanges();
  });

  it('should load the auditorium from the route', () => {
    expect(store.dispatch).toHaveBeenCalledWith(
      enteredAuditoriumEdit({ id: 'a1' }),
    );
  });

  it('should fill the form with the auditorium', () => {
    expect(getByLabel(fixture, 'Name').value).toBe('Großer Saal');
  });
});
