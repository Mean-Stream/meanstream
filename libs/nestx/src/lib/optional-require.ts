import {createRequire} from 'node:module';

const nodeRequire = createRequire(__filename);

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
