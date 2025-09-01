import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingTips } from './shopping-tips';

describe('ShoppingTips', () => {
  let component: ShoppingTips;
  let fixture: ComponentFixture<ShoppingTips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingTips]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppingTips);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
