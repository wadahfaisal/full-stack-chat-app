import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/schemas/user.schema';
import { GatewayModule } from 'src/gateway/gateway.module';
import { MyGateway } from 'src/gateway/gateway';

@Module({
  imports: [
    // MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    GatewayModule,
  ],
  exports: [UserService],
  controllers: [UserController],
  providers: [UserService, MyGateway],
})
export class UserModule {}
