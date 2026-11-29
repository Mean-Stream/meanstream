import {optionalRequire} from './optional-require';

describe('optionalRequire', () => {
  it('returns undefined when the optional package is not installed', () => {
    expect(optionalRequire('mean-stream-test-missing-optional-package')).toBeUndefined();
  });
});
