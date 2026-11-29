import {Inject, Injectable, Logger, Optional} from '@nestjs/common';
import {EventEmitter2} from '@nestjs/event-emitter';
import {ClientProxy} from '@nestjs/microservices';
import {Observable} from 'rxjs';
import type {Subscription} from '@nats-io/transport-node';

@Injectable()
export class EventService {
  constructor(
    @Inject('EVENT_SERVICE') private client: ClientProxy,
    private eventEmitter2: EventEmitter2,
    @Optional() @Inject(Logger) private logger = new Logger(EventService.name),
  ) {
  }

  emit<T>(event: string, data: T, users?: string[], oldData?: T) {
    this.eventEmitter2.emit(event, data, users, oldData);
    this.client.emit(event, {data, users}).subscribe();
  }

  subscribe<T>(event: string, user?: string): Observable<{ event: string, data: T }> {
    return new Observable(observer => {
      let subscription: Subscription | undefined;
      this.client.connect().then(nats => subscription = nats.subscribe(event, {
        callback: (err: Error | null, msg: {subject: string; data: Uint8Array}) => {
          const event = msg.subject;
          const dataStr = Buffer.from(msg.data).toString('utf-8');
          let parsed: { data: { data: T, users?: string[] } };
          try {
            parsed = JSON.parse(dataStr);
          } catch (err: unknown) {
            if (err instanceof Error) {
              this.logger.error(`Invalid message: ${err.message}: ${dataStr}`, err.stack);
            } else {
              this.logger.error(err);
            }
            return;
          }
          const {data: {data, users}} = parsed;
          if (users && (!user || !users.includes(user))) {
            return;
          }
          observer.next({
            event,
            data,
          });
        },
      }));
      return () => subscription?.unsubscribe();
    });
  }
}
