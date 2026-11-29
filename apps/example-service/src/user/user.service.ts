import {EventRepository, EventService, MongooseRepository} from '@mean-stream/nestx';
import {Injectable} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import {User} from './user.schema';

@Injectable()
@EventRepository()
export class UserService extends MongooseRepository<User> {
  constructor(
    @InjectModel(User.name) model,
    private eventService: EventService,
  ) {
    super(model);
  }

  emit(event: string, data: User) {
    this.eventService.emit(`users.${data._id}.${event}`, data);
  }
}
