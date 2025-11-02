import { JwtAuthGuard } from 'src/auth/guards';
import { UserService } from './user.service';
import { Request } from 'express';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  AcceptFriendDto,
  AddFriendDto,
  RejectFriendDto,
  SendMessageDto,
} from './dto';
import { CookieAuthGuard } from 'src/auth/guards/cookie.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  // @Post('addFriend')
  // @HttpCode(HttpStatus.OK)
  // sendFriendRequest(@Req() req: Request, @Body() addFriendDto: AddFriendDto) {
  //   return this.userService.sendFriendRequest(req, addFriendDto);
  // }

  // @Post('acceptFriend')
  // @HttpCode(HttpStatus.OK)
  // acceptFriendRequest(
  //   @Req() req: Request,
  //   @Body() acceptFriendDto: AcceptFriendDto,
  // ) {
  //   return this.userService.acceptFriendRequest(req, acceptFriendDto);
  // }

  // @Post('rejectFriend')
  // @HttpCode(HttpStatus.OK)
  // rejectFriend(@Req() req: Request, @Body() rejectFriendDto: RejectFriendDto) {
  //   return this.userService.rejectFriendRequest(req, rejectFriendDto);
  // }

  // @Post('sendMessage')
  // @HttpCode(HttpStatus.CREATED)
  // sendMessage(@Req() req: Request, @Body() sendMessageDto: SendMessageDto) {
  //   return this.userService.sendMessage(req, sendMessageDto);
  // }

  // @Get('friends')
  // getAllFriends(@Req() req: Request) {
  //   return this.userService.getAllFriends(req.user);
  // }

  // @Get('chats')
  // getRecentChats(@Req() req: Request) {
  //   return this.userService.getRecentChats(req.user);
  // }

  // @Get('chat/:id/friend')
  // getChatPartner(@Req() req: Request, @Param('id') chatId: string) {
  //   return this.userService.getChatPartner(req.user, chatId);
  // }

  // @Get('chat/:id/messages')
  // getChatMessages(@Param('id') chatId: string) {
  //   return this.userService.getChatMessages(chatId);
  // }

  // @Get('friends/requests')
  // getIncomingFriendsRequests(@Req() req: Request) {
  //   return this.userService.getIncomingFriendRequests(req.user);
  // }
}
