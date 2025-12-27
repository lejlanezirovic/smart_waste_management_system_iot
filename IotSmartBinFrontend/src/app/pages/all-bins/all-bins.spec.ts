import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllBins } from './all-bins';

describe('AllBins', () => {
  let component: AllBins;
  let fixture: ComponentFixture<AllBins>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllBins]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllBins);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
