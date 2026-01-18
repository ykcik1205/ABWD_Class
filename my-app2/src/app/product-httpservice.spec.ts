import { TestBed } from '@angular/core/testing';

import { ProductHttpservice } from './product-httpservice';

describe('ProductHttpservice', () => {
  let service: ProductHttpservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductHttpservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
