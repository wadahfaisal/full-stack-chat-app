import { InjectRedis } from '@nestjs-modules/ioredis';
import {
  HttpException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import Redis from 'ioredis';
// import { MyGateway } from 'src/gateway/gateway';
import { SendChatMessageDto } from './dto';
import { sortedChatId } from 'src/utils/helpers';
import { FriendService } from 'src/friend/friend.service';
import { ChatGateway } from './chat.gateway';

@Injectable()
export class ChatService {
  constructor(
    @InjectRedis() private readonly redis: Redis,
    private readonly friendService: FriendService,
    private readonly chatGateway: ChatGateway,
  ) {}

  async sendChatMessage(
    currentUser: Express.User,
    { chatId, messageText }: SendChatMessageDto,
  ) {
    const currentUserId = currentUser.id;

    const [userId1, userId2] = chatId.split('--');

    if (currentUserId !== userId1 && currentUserId !== userId2) {
      throw new UnauthorizedException('Unauthorized');
    }

    const chatPartnerId = currentUserId === userId1 ? userId2 : userId1;
    console.log({ currentUserId, chatPartnerId });

    const friendsIdsList = await this.redis.smembers(
      `user:${currentUserId}:friends`,
    );

    const isFriend = friendsIdsList.includes(chatPartnerId);

    if (!isFriend) {
      throw new UnauthorizedException('Unauthorized');
    }

    const messageSender = await this.redis.hgetall(`user:${currentUserId}`);
    const timestamp = Date.now();
    const messageId = crypto.randomUUID();
    const messageData = {
      id: messageId,
      senderId: messageSender.id,
      text: messageText,
      timestamp,
    };

    try {
      await this.redis.zadd(
        `chat:${sortedChatId(chatId)}:messages`,
        timestamp,
        JSON.stringify(messageData),
      );
    } catch (error) {
      throw new HttpException('Somehting went wrong', 500);
    }

    this.chatGateway.onIncomingMessage({ message: messageData, chatId });
    this.chatGateway.onNewMessage({
      friendId: chatPartnerId,
      message: messageData,
      sender: messageSender,
    });

    return { message: 'Message sent' };
  }

  async getAllChats(currentUser: Express.User) {
    const { friends } = await this.friendService.getAllFriends(currentUser);

    const recentChats = await Promise.all(
      friends.map(async (friend) => {
        const [lastMessageRaw] = (await this.redis.zrange(
          `chat:${sortedChatId(`${currentUser.id}--${friend.id}`)}:messages`,
          -1,
          -1,
        )) as string[];

        // return;
        // const lastMessage = JSON.parse(lastMessageRaw) as Message;
        // let lastMessage: null | Message = null;
        let lastMessage: unknown;
        if (lastMessageRaw) {
          // lastMessage = JSON.parse(lastMessageRaw) as Message;
          lastMessage = JSON.parse(lastMessageRaw);
        }
        console.log(lastMessage);

        return { ...friend, lastMessage };
      }),
    );

    return { recentChats };
  }

  async getChatPartner(currentUser: Express.User, chatId: string) {
    const [userId1, userId2] = chatId.split('--');

    const chatPartnerId = currentUser.id === userId1 ? userId2 : userId1;

    const chatPartner = await this.redis.hgetall(`user:${chatPartnerId}`);
    delete chatPartner.password;

    return { chatPartner };
  }

  async getChatMessages(chatId: string) {
    const chatMessagesRow = await this.redis.zrange(
      // `chat:${chatId}:messages`,
      `chat:${sortedChatId(chatId)}:messages`,
      0,
      -1,
    );

    const chatMessages = chatMessagesRow
      .map((message) => JSON.parse(message))
      .reverse();

    return { chatMessages };
  }
}
