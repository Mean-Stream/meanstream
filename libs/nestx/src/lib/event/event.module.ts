import {Global, Module} from '@nestjs/common';
import {EventEmitterModule} from '@nestjs/event-emitter';
import {ClientProxyFactory} from '@nestjs/microservices';
import {EventGateway} from './event.gateway';
import {ConfigurableModuleClass, MODULE_OPTIONS_TOKEN} from './event.module-def';
import type {EventModuleOptions} from './event.module-def';
import {EventService} from './event.service';

@Global()
@Module({
  imports: [
    EventEmitterModule.forRoot({
      wildcard: true,
      global: true,
    }),
  ],
  providers: [
    EventService,
    EventGateway,
    {
      provide: 'EVENT_SERVICE',
      inject: [MODULE_OPTIONS_TOKEN],
      useFactory: (options: EventModuleOptions) => ClientProxyFactory.create({
        transport: options.transport,
        options: options.transportOptions,
      }),
    },
  ],
  exports: [EventService],
})
export class EventModule extends ConfigurableModuleClass {
}
