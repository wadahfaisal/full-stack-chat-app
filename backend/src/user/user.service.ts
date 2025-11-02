import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import {
  AcceptFriendDto,
  AddFriendDto,
  RejectFriendDto,
  SendMessageDto,
} from './dto';
import { Request } from 'express';
import { Payload } from 'src/auth/strategies';
import { InjectRedis } from '@nestjs-modules/ioredis';
import Redis from 'ioredis';
import { nanoid } from 'nanoid';
import { sortedChatId } from 'src/utils/helpers';
import { MyGateway } from 'src/gateway/gateway';

@Injectable()
export class UserService {
  constructor(
    @InjectRedis() private readonly redis: Redis,
    private readonly gateway: MyGateway,
  ) {}
}
