import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { MyGateway } from 'src/gateway/gateway';
import { FriendService } from 'src/friend/friend.service';
import { ChatGateway } from './chat.gateway';
import { FriendGateway } from 'src/friend/friend.gateway';

@Module({
  controllers: [ChatController],
  providers: [ChatService, FriendService, ChatGateway, FriendGateway],
})
export class ChatModule {}
