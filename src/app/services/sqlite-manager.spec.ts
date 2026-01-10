import { TestBed } from '@angular/core/testing';

import { SqliteManager } from './sqlite-manager';

describe('SqliteManager', () => {
  let service: SqliteManager;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SqliteManager);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
