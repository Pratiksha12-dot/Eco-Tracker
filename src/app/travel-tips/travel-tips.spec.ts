import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelTips } from './travel-tips';

describe('TravelTips', () => {
  let component: TravelTips;
  let fixture: ComponentFixture<TravelTips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelTips]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TravelTips);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
