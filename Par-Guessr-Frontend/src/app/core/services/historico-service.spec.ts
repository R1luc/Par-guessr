import { TestBed } from '@angular/core/testing';
import { providersHttpTeste } from '../../../testing/http';

import { HistoricoService } from './historico-service';

describe('HistoricoService', () => {
  let service: HistoricoService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: providersHttpTeste });
    service = TestBed.inject(HistoricoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
