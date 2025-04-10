import { TestBed } from '@angular/core/testing';

import { AssistanceApiService } from './assistance-api.service';

describe('AssistanceApiService', () => {
  let service: AssistanceApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssistanceApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
