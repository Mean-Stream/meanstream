import {applyDecorators, createParamDecorator, ExecutionContext, UseGuards} from '@nestjs/common';
import {AuthGuard} from '@nestjs/passport';
import {optionalRequire} from '../optional-require';

export const DEFAULT_DESCRIPTION = 'Missing or invalid Bearer token.';

export function Auth(description = DEFAULT_DESCRIPTION) {
  const swagger = optionalRequire<typeof import('@nestjs/swagger')>('@nestjs/swagger');
  const useGuards = UseGuards(AuthGuard('jwt'));
  return swagger ? applyDecorators(
    useGuards,
    swagger.ApiBearerAuth(),
    swagger.ApiUnauthorizedResponse({description}),
  ) : useGuards;
}

export const AuthUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
