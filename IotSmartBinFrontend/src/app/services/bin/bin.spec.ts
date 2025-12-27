import { TestBed } from '@angular/core/testing';

import { Bin } from './bin';

describe('Bin', () => {
  let service: Bin;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bin);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
