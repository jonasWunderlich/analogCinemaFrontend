import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { mockAuditorium } from 'src/app/core/_mock/auditorium.mock';
import { AuditoriumListComponent } from './auditorium-list.component';

describe('AuditoriumListComponent', () => {
  let fixture: ComponentFixture<AuditoriumListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumListComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(AuditoriumListComponent);
  });

  it('should link every auditorium to its detail page', () => {
    fixture.componentRef.setInput('auditoriums', [
      mockAuditorium({ id: 'a1', title: 'Großer Saal' }),
    ]);
    fixture.detectChanges();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.textContent).toContain('Großer Saal');
    expect(link.getAttribute('href')).toBe('/auditorium/a1');
  });

  it('should say when there are no auditoriums', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Noch keine Säle');
  });
});
