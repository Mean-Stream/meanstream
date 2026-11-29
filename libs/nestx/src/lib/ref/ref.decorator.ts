import {applyDecorators} from '@nestjs/common';
import type {PropOptions} from '@nestjs/mongoose';
import {IsOptional} from 'class-validator';
import type {IndexDefinition, IndexDirection} from 'mongoose';
import {Types} from 'mongoose';
import {optionalRequire} from '../optional-require';
import {AsObjectId} from './objectid.decorator';

const EXAMPLE_OBJECT_ID = '62fc9b33773277d12d28929b';

export type RefOptions = {
  array?: boolean;
  optional?: boolean;
  index?: boolean | IndexDirection | IndexDefinition;
};

export function Ref(ref: string, {array, optional, index}: RefOptions = {}): PropertyDecorator {
  const decorators: PropertyDecorator[] = [
    AsObjectId({each: array}),
  ];

  if (optional) {
    decorators.push(IsOptional());
  }

  const mongoose = optionalRequire<typeof import('@nestjs/mongoose')>('@nestjs/mongoose');
  if (mongoose) {
    const propOptions: PropOptions = array ? {
      type: [{type: Types.ObjectId, ref}],
      required: !optional,
    } : {
      type: Types.ObjectId,
      ref,
      required: !optional,
    };
    if (index) {
      propOptions.index = index;
    }
    decorators.push(mongoose.Prop(propOptions));
  }
  const swagger = optionalRequire<typeof import('@nestjs/swagger')>('@nestjs/swagger');
  if (swagger) {
    decorators.push(swagger.ApiProperty({
      type: 'string',
      format: 'objectid',
      isArray: array,
      example: array ? [EXAMPLE_OBJECT_ID] : EXAMPLE_OBJECT_ID,
      required: !optional,
    }));
  }
  return applyDecorators(...decorators);
}

export function OptionalRef(ref: string, options: RefOptions = {}): PropertyDecorator {
  return Ref(ref, {...options, optional: true});
}

export function RefArray(ref: string, options: RefOptions = {}): PropertyDecorator {
  return Ref(ref, {...options, array: true});
}
