import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { of } from 'rxjs';
import {
  selectActiveAuditorium,
  selectActiveAuditoriumCinema,
  selectActiveAuditoriumProjections,
  selectAuditoriumLoading,
} from 'src/app/+state/auditorium-store/auditorium.selectors';
import { mockAuditorium } from 'src/app/core/_mock/auditorium.mock';
import { mockCinema } from 'src/app/core/_mock/cinema.mock';
import { AuditoriumService } from '../auditorium.service';
import { enteredAuditoriumDetails } from './auditorium-details.actions';
import { AuditoriumDetailsComponent } from './auditorium-details.component';

describe('AuditoriumDetailsComponent', () => {
  let fixture: ComponentFixture<AuditoriumDetailsComponent>;
  let store: MockStore;
  const cinema = mockCinema({ id: 'c1', title: 'Schauburg' });
  const auditorium = mockAuditorium({
    id: 'a1',
    title: 'Großer Saal',
    cinemaRef: 'c1',
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumDetailsComponent],
      providers: [
        provideRouter([]),
        provideMockStore({
          selectors: [
            { selector: selectActiveAuditorium, value: auditorium },
            { selector: selectActiveAuditoriumCinema, value: cinema },
            { selector: selectActiveAuditoriumProjections, value: [] },
            { selector: selectAuditoriumLoading, value: false },
          ],
        }),
        AuditoriumService,
        { provide: ActivatedRoute, useValue: { params: of({ id: 'a1' }) } },
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    vi.spyOn(store, 'dispatch');
    fixture = TestBed.createComponent(AuditoriumDetailsComponent);
    fixture.detectChanges();
  });

  it('should load the auditorium from the route', () => {
    expect(store.dispatch).toHaveBeenCalledWith(
      enteredAuditoriumDetails({ id: 'a1' }),
    );
  });

  it('should show title, cinema and data sheet', () => {
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Großer Saal');
    expect(text).toContain('Schauburg');
    expect(text).toContain('Technik');
    expect(
      fixture.nativeElement.querySelector('app-auditorium-sheet'),
    ).not.toBeNull();
  });
});
