import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { mockAuditorium } from 'src/app/core/_mock/auditorium.mock';
import {
  Auditorium,
  AuditoriumCreate,
  emptyAuditorium,
} from 'src/app/core/_models/auditorium';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { AuditoriumFormComponent } from './auditorium-form.component';

describe('AuditoriumFormComponent', () => {
  let component: AuditoriumFormComponent;
  let fixture: ComponentFixture<AuditoriumFormComponent>;
  let emitted: AuditoriumCreate[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumFormComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditoriumFormComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('cinemaOptions', [
      { id: 'c1', label: 'Schauburg (Karlsruhe)' },
    ]);
    emitted = [];
    component.submitEvent.subscribe((v) => emitted.push(v));
    fixture.detectChanges();
  });

  it('should not emit when name and cinema are missing', async () => {
    await submit(fixture);
    expect(emitted.length).toBe(0);
    expect(getByLabel(fixture, 'Name').getAttribute('aria-invalid')).toBe(
      'true',
    );
    expect(fixture.nativeElement.textContent).toContain(
      'Bitte einen Namen eingeben.',
    );
    expect(fixture.nativeElement.textContent).toContain(
      'Bitte ein Kino wählen.',
    );
  });

  it('should emit a complete auditorium for the preselected cinema', async () => {
    fixture.componentRef.setInput('cinemaRef', 'c1');
    fixture.detectChanges();
    typeInto(getByLabel(fixture, 'Name'), 'Saal 1');
    typeInto(getByLabel(fixture, 'Plätze'), '120');
    fixture.detectChanges();

    await submit(fixture);

    expect(emitted.length).toBe(1);
    expect(emitted[0]).toEqual({
      ...emptyAuditorium(),
      title: 'Saal 1',
      cinemaRef: 'c1',
      seating: { ...emptyAuditorium().seating, seats: 120 },
    });
  });

  it('should only ask for film details once a film gauge is chosen', () => {
    expect(() => getByLabel(fixture, 'Betriebsart')).toThrow();

    const base = emptyAuditorium();
    fixture.componentRef.setInput('inputValue', {
      ...base,
      id: 'a1',
      images: [],
      film: { ...base.film, gauges: ['35mm'] },
    } satisfies Auditorium);
    fixture.detectChanges();

    expect(getByLabel(fixture, 'Betriebsart').getAttribute('role')).toBe(
      'combobox',
    );
    expect(
      getByLabel(fixture, 'Variable Geschwindigkeit (Stummfilm)'),
    ).toBeTruthy();
  });

  it('should fill in an existing auditorium including nested groups', async () => {
    const auditorium = mockAuditorium({
      id: 'a1',
      title: 'Großer Saal',
      cinemaRef: 'c1',
    });
    fixture.componentRef.setInput('inputValue', auditorium);
    fixture.detectChanges();

    expect(getByLabel(fixture, 'Name').value).toBe('Großer Saal');
    expect(getByLabel(fixture, 'Plätze').value).toBe(
      String(auditorium.seating.seats),
    );

    await submit(fixture);
    expect(emitted[0].screen).toEqual(auditorium.screen);
    expect(emitted[0].film).toEqual(auditorium.film);
    expect(emitted[0]).not.toHaveProperty('id');
  });

  it('should label the equipment selects', () => {
    for (const label of ['Filmformate', 'DCP-Auflösung', 'Kanal-Layout']) {
      expect(getByLabel(fixture, label).getAttribute('role')).toBe('combobox');
    }
  });
});
