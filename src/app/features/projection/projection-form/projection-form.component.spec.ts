import { ComponentFixture, TestBed } from '@angular/core/testing';
import { emptyAuditorium } from 'src/app/core/_models/auditorium';
import { Projection, ProjectionCreate } from 'src/app/core/_models/projection';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionFormComponent } from './projection-form.component';

describe('ProjectionFormComponent', () => {
  let component: ProjectionFormComponent;
  let fixture: ComponentFixture<ProjectionFormComponent>;
  let emitted: ProjectionCreate[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectionFormComponent],
      providers: provideTestEnvironment(),
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectionFormComponent);
    component = fixture.componentInstance;
    emitted = [];
    component.submitEvent.subscribe((v) => emitted.push(v));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should require a title', async () => {
    await submit(fixture);
    expect(emitted.length).toBe(0);
  });

  it('should emit title, date and checkbox value', async () => {
    typeInto(getByLabel(fixture, 'Titel'), 'Stalker');
    const date = getByLabel(fixture, 'Datum');
    typeInto(date, '2026-12-24');
    const black = getByLabel(fixture, 'Titel schwärzen');
    black.click();
    fixture.detectChanges();

    await submit(fixture);

    expect(emitted.length).toBe(1);
    expect(emitted[0].title).toBe('Stalker');
    expect(emitted[0].black).toBe(true);
    expect(emitted[0].date).toBe(new Date(2026, 11, 24).toISOString());
  });

  it('should show the date of an existing projection', () => {
    fixture.componentRef.setInput('inputValue', {
      id: 'p1',
      title: 'Stalker',
      text: '',
      date: new Date(2026, 0, 5).toISOString(),
    } as Projection);
    fixture.detectChanges();

    expect(getByLabel(fixture, 'Datum').value).toBe('2026-01-05');
  });

  describe('with cinemas and auditoriums', () => {
    const base = emptyAuditorium();
    const filmHall = {
      ...base,
      id: 'a1',
      images: [],
      title: 'Saal 1',
      cinemaRef: 'c1',
      film: { ...base.film, gauges: ['35mm' as const] },
    };
    const otherHall = {
      ...filmHall,
      id: 'a2',
      title: 'Saal X',
      cinemaRef: 'c2',
    };

    function editProjection(changes: Partial<Projection>): void {
      fixture.componentRef.setInput('cinemaOptions', [
        { id: 'c1', label: 'Kino 1' },
        { id: 'c2', label: 'Kino 2' },
      ]);
      fixture.componentRef.setInput('auditoriums', [filmHall, otherHall]);
      fixture.componentRef.setInput('inputValue', {
        id: 'p1',
        title: 'Stalker',
        text: '',
        date: new Date(2026, 0, 5).toISOString(),
        cinemaRef: 'c1',
        auditoriumRef: 'a1',
        ...changes,
      } as Projection);
      fixture.detectChanges();
    }

    it('should show the chosen auditorium of the chosen cinema', () => {
      editProjection({});
      expect(getByLabel(fixture, 'Saal').textContent).toContain('Saal 1');
    });

    it('should warn when the print does not fit the auditorium', () => {
      editProjection({ format: '70mm' });
      expect(fixture.nativeElement.textContent).toContain(
        'Saal 1 kann laut Datenblatt kein 70 mm spielen.',
      );
    });

    it('should accept a print the auditorium can play', () => {
      editProjection({ format: '35mm' });
      expect(fixture.nativeElement.querySelector('.form-warning')).toBeNull();
      expect(getByLabel(fixture, 'Seitenverhältnis')).toBeTruthy();
    });
  });
});
