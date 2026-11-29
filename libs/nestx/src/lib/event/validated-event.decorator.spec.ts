import { describe, expect, it } from 'vitest';
import {BadRequestException} from '@nestjs/common';
import {IsNotEmpty, IsString, Min} from 'class-validator';
import {ValidatedEvent} from './validated-event.decorator';

describe('ValidatedEvent', () => {
  class Dto {
    @IsString()
    @IsNotEmpty()
    foo: string;

    @Min(0)
    bar: number;
  }

  class Example {
    @ValidatedEvent({transform: true})
    async example(dto: Dto) {
      return dto;
    }
  }

  it('should transform DTOs', async () => {
    const example = new Example();
    const result = await example.example({
      foo: 'foo',
      bar: 42,
    });
    expect(result).toBeInstanceOf(Dto);
  });

  it('should create BadRequestExceptions', async () => {
    const example = new Example();
    const error = await example.example({
      foo: '',
      bar: -1,
    }).catch((error: unknown) => error);
    expect(error).toBeInstanceOf(BadRequestException);
    expect((error as BadRequestException).getResponse()).toMatchObject({message: [
      'foo should not be empty',
      'bar must not be less than 0',
    ]});
  });
});
