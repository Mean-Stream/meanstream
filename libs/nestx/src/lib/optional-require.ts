import {createRequire} from 'node:module';
import {resolve} from 'node:path';

const nodeRequire = createRequire(
  typeof __filename === 'undefined'
    ? resolve(process.argv[1] ?? 'package.json')
    : __filename
);

export function optionalRequire<T>(packageName: string): T | undefined {
  try {
    nodeRequire.resolve(packageName);
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'MODULE_NOT_FOUND') {
      return undefined;
    }
    throw error;
  }
  return nodeRequire(packageName) as T;
}
