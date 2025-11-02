import { InjectRedis } from '@nestjs-modules/ioredis';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import Redis from 'ioredis';
import { Server, Socket } from 'socket.io';
import { sortedChatId, toPusherKey } from 'src/utils/helpers';

@WebSocketGateway({
  cors: { origin: ['http://localhost:3000', 'http://127.0.0.1:3000'] },
})
export class FriendGateway {
  //   constructor(@InjectRedis() private readonly redis: Redis) {}

  @WebSocketServer()
  server: Server;

  @SubscribeMessage('new_friend')
  onNewFriend(@MessageBody() body: any, @ConnectedSocket() socket?: Socket) {
    const { requestSenderId, currentUserId } = body;

    console.log({ onNewFriend: requestSenderId, currentUserId });

    this.server
      .to(toPusherKey(`user:${requestSenderId}:friends`))
      .emit('new_friend');

    socket.join([
      toPusherKey(`user:${requestSenderId}:chats`),
      toPusherKey(
        `chat:${sortedChatId(`${currentUserId}--${requestSenderId}`)}`,
      ),
    ]);
  }

  @SubscribeMessage('incoming_friend_requests')
  onIncomingFriendRequest(@MessageBody() body: any) {
    const { receiverId, senderId, senderEmail } = body;

    this.server
      .to(toPusherKey(`user:${receiverId}:incoming_friend_requests`))
      .emit('incoming_friend_requests', { senderId, senderEmail });
  }
}
