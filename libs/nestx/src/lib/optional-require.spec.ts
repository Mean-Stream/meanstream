import { describe, expect, it } from 'vitest';
import {optionalRequire} from './optional-require';

describe('optionalRequire', () => {
  it('loads installed packages from the running application', () => {
    expect(
      optionalRequire<typeof import('@nestjs/common')>('@nestjs/common')
    ).toBeDefined();
  });

  it('returns undefined when the optional package is not installed', () => {
    expect(optionalRequire('mean-stream-test-missing-optional-package')).toBeUndefined();
  });
});
