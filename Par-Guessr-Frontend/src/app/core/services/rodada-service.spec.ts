import { TestBed } from '@angular/core/testing';
import { providersHttpTeste } from '../../../testing/http';

import { RodadaService } from './rodada-service';

describe('RodadaService', () => {
  let service: RodadaService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: providersHttpTeste });
    service = TestBed.inject(RodadaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
