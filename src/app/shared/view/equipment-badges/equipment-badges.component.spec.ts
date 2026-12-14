import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EquipmentBadgesComponent } from './equipment-badges.component';

describe('EquipmentBadgesComponent', () => {
  let fixture: ComponentFixture<EquipmentBadgesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipmentBadgesComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(EquipmentBadgesComponent);
  });

  it('should render one item per badge', () => {
    fixture.componentRef.setInput('items', ['70 mm', '35 mm']);
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('li');
    expect(Array.from(items, (li: Element) => li.textContent?.trim())).toEqual([
      '70 mm',
      '35 mm',
    ]);
  });

  it('should render nothing without items', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('ul')).toBeNull();
  });
});
