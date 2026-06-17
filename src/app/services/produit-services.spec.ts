import { TestBed } from '@angular/core/testing';

import { ProduitServices } from './produit-services';

describe('ProduitServices', () => {
  let service: ProduitServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProduitServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
