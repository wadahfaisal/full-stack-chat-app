import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { RedisModule } from '@nestjs-modules/ioredis';
import { FriendModule } from './friend/friend.module';
import { ChatModule } from './chat/chat.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';

@Module({
  imports: [
    RedisModule.forRootAsync({
      // type: 'single',
      // url: 'redis://localhost:6379',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'single',
        url: configService.get<string>('REDIS_URI'),
        // options: {
        //   username: configService.get<string>('REDIS_USERNAME'),
        //   password: configService.get<string>('REDIS_PASSWORD'),
        // },
      }),
    }),
    ConfigModule.forRoot({ isGlobal: true }),

    AuthModule,
    UserModule,

    FriendModule,
    ChatModule,
    CloudinaryModule,
    RedisModule,
  ],
  providers: [],
})
export class AppModule {}
