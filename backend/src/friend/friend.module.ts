import { Module } from '@nestjs/common';
import { FriendService } from './friend.service';
import { FriendController } from './friend.controller';
import { MyGateway } from 'src/gateway/gateway';
import { FriendGateway } from './friend.gateway';

@Module({
  controllers: [FriendController],
  providers: [FriendService, FriendGateway],
})
export class FriendModule {}
