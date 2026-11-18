import { TestBed } from '@angular/core/testing';
import { SkyboardData } from './skyboard-data';

describe('SkyboardData', () => {
  let service: SkyboardData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SkyboardData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
