import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllTips } from './view-all-tips';

describe('ViewAllTips', () => {
  let component: ViewAllTips;
  let fixture: ComponentFixture<ViewAllTips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllTips]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAllTips);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
