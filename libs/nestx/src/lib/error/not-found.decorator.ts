import {applyDecorators, UseInterceptors} from '@nestjs/common';
import {NotFoundInterceptor} from './not-found.interceptor';
import {optionalRequire} from '../optional-require';

export function NotFound(description = 'Not found') {
  const apiNotFound = optionalRequire<typeof import('@nestjs/swagger')>('@nestjs/swagger')?.ApiNotFoundResponse;
  return applyDecorators(
    UseInterceptors(NotFoundInterceptor),
    ...(apiNotFound ? [apiNotFound({description})] : []),
  );
}
