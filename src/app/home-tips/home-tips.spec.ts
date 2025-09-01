import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeTips } from './home-tips';

describe('HomeTips', () => {
  let component: HomeTips;
  let fixture: ComponentFixture<HomeTips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeTips]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeTips);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
