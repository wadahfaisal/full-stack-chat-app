import { InjectRedis } from '@nestjs-modules/ioredis';
import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import Redis from 'ioredis';
import { MyGateway } from 'src/gateway/gateway';
import { AcceptFriendDto, RejectFriendDto, SendRequestDto } from './dto';
import { FriendGateway } from './friend.gateway';

@Injectable()
export class FriendService {
  constructor(
    @InjectRedis() private readonly redis: Redis,
    // private readonly gateway: MyGateway,
    private readonly friendGateway: FriendGateway,
  ) {}

  async getAllFriends(currentUser: Express.User) {
    const friendsIds = (await this.redis.smembers(
      `user:${currentUser.id}:friends`,
    )) as string[];

    const friends = await Promise.all(
      friendsIds.map(async (friendId) => {
        const friendDetail = await this.redis.hgetall(`user:${friendId}`);
        delete friendDetail.password;
        return friendDetail;
      }),
    );

    return { friends };
  }

  async sendRequest(currentUser: Express.User, { email }: SendRequestDto) {
    console.log({
      body: {
        email,
        currentUser,
      },
    });
    // currentUser.
    if (currentUser.email === email) {
      throw new BadRequestException('You cannot add yourself as a friend');
    }

    const userId = await this.redis.get(`user:${email}`);

    if (!userId) {
      throw new NotFoundException('User does not exist');
    }

    const currentUserId = currentUser.id;

    const hasSentRequest = await this.redis.sismember(
      `user:${userId}:incoming_friend_requests`,
      currentUserId,
    );

    if (hasSentRequest) {
      throw new BadRequestException(
        'You have already sent request to this user',
      );
    }

    const isAlreadyFriend = await this.redis.sismember(
      `user:${currentUserId}:friends`,
      userId,
    );

    if (isAlreadyFriend) {
      throw new BadRequestException('User is already a friend');
    }

    try {
      await this.redis.sadd(
        `user:${userId}:incoming_friend_requests`,
        currentUserId,
      );
    } catch (error) {
      throw new HttpException('Something went wrong', 500);
    }

    this.friendGateway.onIncomingFriendRequest({
      receiverId: userId,
      senderId: currentUser.id,
      senderEmail: currentUser.email,
    });

    return { message: 'Friend request sent successfully' };
  }

  async acceptFriend(
    currentUser: Express.User,
    { userId: requestSenderId }: AcceptFriendDto,
  ) {
    const currentUserId = currentUser.id;

    const isAlreadyFriend = await this.redis.sismember(
      `user:${currentUserId}:friends`,
      requestSenderId,
    );

    if (isAlreadyFriend) {
      throw new BadRequestException('User is already a friend');
    }

    const isInFriendRequests = await this.redis.sismember(
      `user:${currentUserId}:incoming_friend_requests`,
      requestSenderId,
    );

    if (!isInFriendRequests) {
      throw new BadRequestException("You can't add this user as friend");
    }

    try {
      await this.redis.sadd(`user:${currentUserId}:friends`, requestSenderId);
      await this.redis.sadd(`user:${requestSenderId}:friends`, currentUserId);
      await this.redis.srem(
        `user:${currentUserId}:incoming_friend_requests`,
        requestSenderId,
      );
    } catch (error) {
      throw new HttpException('Somehting went wrong', 500);
    }

    this.friendGateway.onNewFriend({ requestSenderId, currentUserId });

    return { message: 'Friend added successfully' };
  }

  async rejectFriend(currentUser: Express.User, { userId }: RejectFriendDto) {
    const currentUserId = currentUser.id;

    const friendRequest = await this.redis.sismember(
      `user:${currentUserId}:incoming_friend_requests`,
      userId,
    );

    if (!friendRequest) {
      throw new NotFoundException('friend request does not exist');
    }

    try {
      await this.redis.srem(
        `user:${currentUserId}:incoming_friend_requests`,
        userId,
      );
    } catch (error) {
      throw new HttpException('Somehting went wrong', 500);
    }
    return { message: 'Request rejected successfully' };
  }

  async getIncomingRequests(currentUser: Express.User) {
    const requestSendersIds = await this.redis.smembers(
      `user:${currentUser.id}:incoming_friend_requests`,
    );

    const friendsRequests = await Promise.all(
      requestSendersIds.map(async (senderId) => {
        const requestSender = await this.redis.hgetall(`user:${senderId}`);
        delete requestSender.password;
        return {
          senderId: requestSender.id,
          senderUsername: requestSender.name,
          senderEmail: requestSender.email,
        };
      }),
    );

    return { friendsRequests };
  }

  async getAllFriendsIds(currentUser: Express.User) {
    const friendsIds = (await this.redis.smembers(
      `user:${currentUser.id}:friends`,
    )) as string[];

    return { friendsIds };
  }
}
