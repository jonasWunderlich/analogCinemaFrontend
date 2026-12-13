import { HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Cinema, CinemaCreate } from 'src/app/core/_models/cinema';
import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { CinemaFormComponent } from './cinema-form.component';

describe('CinemaFormComponent', () => {
  let component: CinemaFormComponent;
  let fixture: ComponentFixture<CinemaFormComponent>;
  let emitted: CinemaCreate[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CinemaFormComponent],
      providers: [...provideTestEnvironment(), CinemaService],
    }).compileComponents();

    fixture = TestBed.createComponent(CinemaFormComponent);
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
    expect(getByLabel(fixture, 'Titel').getAttribute('aria-invalid')).toBe(
      'true',
    );
  });

  it('should validate the postcode', async () => {
    typeInto(getByLabel(fixture, 'Titel'), 'Kino');
    typeInto(getByLabel(fixture, 'PLZ'), '123');
    fixture.detectChanges();
    await submit(fixture);

    expect(emitted.length).toBe(0);
    expect(fixture.nativeElement.textContent).toContain(
      'Bitte eine gültige Postleitzahl eingeben.',
    );
  });

  it('should keep the coordinates read-only', () => {
    expect(getByLabel(fixture, 'Latitude').readOnly).toBe(true);
    expect(getByLabel(fixture, 'Longitude').readOnly).toBe(true);
  });

  it('should emit the form value on submit', async () => {
    typeInto(getByLabel(fixture, 'Titel'), 'Kino');
    typeInto(getByLabel(fixture, 'PLZ'), '04109');
    fixture.detectChanges();
    await submit(fixture);

    expect(emitted).toEqual([
      expect.objectContaining({
        title: 'Kino',
        postcode: '04109',
        latitude: 0,
        country: 'DE',
        status: 'active',
        openedYear: undefined,
      }),
    ]);
  });

  it('should fill in an existing cinema and offer delete', async () => {
    const cinema = {
      id: 'c1',
      title: 'Schauburg',
      city: 'Leipzig',
      geoCoordinates: [],
      images: [],
      auditoriumRefs: [],
      projectionRefs: [],
      reportRefs: [],
      eventRefs: [],
    } as Cinema;
    fixture.componentRef.setInput('inputValue', cinema);
    fixture.detectChanges();

    expect(getByLabel(fixture, 'Titel').value).toBe('Schauburg');
    expect(getByLabel(fixture, 'Stadt').value).toBe('Leipzig');

    const deleted: Cinema[] = [];
    component.deleteEvent.subscribe((c) => deleted.push(c));
    const deleteButton = Array.from<HTMLButtonElement>(
      fixture.nativeElement.querySelectorAll('button'),
    ).find((b) => b.textContent?.includes('Löschen'));
    deleteButton!.click();
    expect(deleted).toEqual([cinema]);

    await submit(fixture);
    expect(emitted[0]).not.toHaveProperty('id');
  });

  it('should look up coordinates once the address is complete', async () => {
    vi.useFakeTimers();
    try {
      const http = TestBed.inject(HttpTestingController);
      typeInto(getByLabel(fixture, 'Strasse Hausnummer'), 'Hauptstr. 1');
      typeInto(getByLabel(fixture, 'PLZ'), '04109');
      typeInto(getByLabel(fixture, 'Stadt'), 'Leipzig');
      fixture.detectChanges();
      TestBed.tick();
      vi.advanceTimersByTime(1000);

      const req = http.expectOne(() => true);
      req.flush({ data: [{ latitude: 51.3, longitude: 12.4 }] });
      fixture.detectChanges();

      expect(getByLabel(fixture, 'Latitude').value).toBe('51.3');
      expect(getByLabel(fixture, 'Longitude').value).toBe('12.4');
    } finally {
      vi.useRealTimers();
    }
  });

  it('should reject an opening year in the future', async () => {
    typeInto(getByLabel(fixture, 'Titel'), 'Kino');
    typeInto(getByLabel(fixture, 'Eröffnungsjahr'), '2999');
    fixture.detectChanges();
    await submit(fixture);

    expect(emitted.length).toBe(0);
    expect(fixture.nativeElement.textContent).toContain(
      'Das Jahr liegt in der Zukunft.',
    );
  });
});
