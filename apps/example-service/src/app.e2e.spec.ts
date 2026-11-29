import { describe, expect, it, vi } from 'vitest';
import { Test } from '@nestjs/testing';
import { EventService } from '@clashsoft/nestx';
import { UserController } from './user/user.controller';
import { UserService } from './user/user.service';

describe('UserController (e2e)', () => {
  it('serves the users endpoint over HTTP', async () => {
    const users = [{ id: '1', name: 'Ada' }];
    const findAll = vi.fn().mockResolvedValue(users);
    const module = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        { provide: UserService, useValue: { findAll } },
        { provide: EventService, useValue: { subscribe: vi.fn() } },
      ],
    }).compile();
    const app = module.createNestApplication();
    await app.listen(0);

    try {
      const response = await fetch(`${await app.getUrl()}/users`);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual(users);
      expect(findAll).toHaveBeenCalledOnce();
    } finally {
      await app.close();
    }
  });
});
