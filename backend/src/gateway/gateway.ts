import { InjectRedis } from '@nestjs-modules/ioredis';
import { OnModuleInit } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import Redis from 'ioredis';
import { Server, Socket } from 'socket.io';
import { UserService } from 'src/user/user.service';
import { sortedChatId, toPusherKey } from 'src/utils/helpers';

@WebSocketGateway({
  cors: { origin: ['http://localhost:3000', 'http://127.0.0.1:3000'] },
})
export class MyGateway implements OnModuleInit {
  constructor(@InjectRedis() private readonly redis: Redis) {}

  @WebSocketServer()
  server: Server;

  onModuleInit() {
    // this.server.on('connection', (socket) => {
    // console.log(socket.id, 'connected');
    // });
  }

  // @SubscribeMessage('connection')
  // async onConnect(@MessageBody() body: any, @ConnectedSocket() socket: Socket) {
  //   const { user } = body;

  //   // console.log('connected', body);
  //   console.log('connected : ', { userId: user.id, socketId: socket.id });

  //   const friendsIds = await this.redis.smembers(`user:${user.id}:friends`);

  //   let friendsRooms: string[] = [];
  //   friendsIds.forEach((friendId) => {
  //     friendsRooms.push(
  //       toPusherKey(`chat:${sortedChatId(`${user.id}--${friendId}`)}`),
  //     );
  //   });

  //   const allRooms = [
  //     ...friendsRooms,
  //     toPusherKey(`user:${user.id}:incoming_friend_requests`),
  //     toPusherKey(`user:${user.id}:friends`),
  //     toPusherKey(`user:${user.id}:chats`),
  //   ];
  //   socket.join(allRooms);
  // }

  @SubscribeMessage('incoming_message')
  onIncomingMessage(@MessageBody() body: any) {
    const { chatId, message } = body;

    this.server
      .to(toPusherKey(`chat:${sortedChatId(chatId)}`))
      .emit('incoming_message', message);
  }

  @SubscribeMessage('new_message')
  onNewMessage(@MessageBody() body: any) {
    const { friendId, message, sender } = body;

    this.server.to(toPusherKey(`user:${friendId}:chats`)).emit('new_message', {
      ...message,
      senderImg: sender.image,
      senderName: sender.name,
    });
  }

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
