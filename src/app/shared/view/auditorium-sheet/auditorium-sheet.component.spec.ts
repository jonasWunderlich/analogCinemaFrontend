import { ComponentFixture, TestBed } from '@angular/core/testing';
import { emptyAuditorium } from 'src/app/core/_models/auditorium';
import { AuditoriumSheetComponent } from './auditorium-sheet.component';

describe('AuditoriumSheetComponent', () => {
  let fixture: ComponentFixture<AuditoriumSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumSheetComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(AuditoriumSheetComponent);
  });

  it('should show the equipment with readable labels', () => {
    const base = emptyAuditorium();
    fixture.componentRef.setInput('auditorium', {
      ...base,
      id: 'a1',
      images: [],
      film: {
        ...base.film,
        gauges: ['70mm', '35mm'],
        mode: 'changeover',
        soundFormats: ['dolby-sr'],
      },
      screen: { ...base.screen, widthM: 10, heightM: 4.2 },
    });
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('70 mm, 35 mm');
    expect(text).toContain('Überblendbetrieb (2 Projektoren)');
    expect(text).toContain('Dolby SR (Lichtton)');
    expect(text).toContain('10 × 4,2 m');
  });
});
