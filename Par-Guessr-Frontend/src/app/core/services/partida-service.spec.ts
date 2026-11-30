import { TestBed } from '@angular/core/testing';
import { providersHttpTeste } from '../../../testing/http';

import { PartidaService } from './partida-service';

describe('PartidaService', () => {
  let service: PartidaService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: providersHttpTeste });
    service = TestBed.inject(PartidaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
