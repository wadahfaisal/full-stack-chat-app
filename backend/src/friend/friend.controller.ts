import { AcceptFriendDto, RejectFriendDto, SendRequestDto } from './dto';
import { FriendService } from './friend.service';
import { Request } from 'express';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CookieAuthGuard } from 'src/auth/guards/cookie.guard';

@Controller('friends')
@UseGuards(CookieAuthGuard)
export class FriendController {
  constructor(private readonly friendService: FriendService) {}

  @Get()
  getAllFriends(@Req() req: Request) {
    return this.friendService.getAllFriends(req.user);
  }

  @Post('request')
  @HttpCode(HttpStatus.OK)
  sendRequest(@Req() req: Request, @Body() sendReuestDto: SendRequestDto) {
    return this.friendService.sendRequest(req.user, sendReuestDto);
  }

  @Post('accept')
  @HttpCode(HttpStatus.OK)
  acceptFriend(@Req() req: Request, @Body() acceptFriendDto: AcceptFriendDto) {
    return this.friendService.acceptFriend(req.user, acceptFriendDto);
  }

  @Post('reject')
  @HttpCode(HttpStatus.OK)
  rejectFriend(@Req() req: Request, @Body() rejectFriendDto: RejectFriendDto) {
    return this.friendService.rejectFriend(req.user, rejectFriendDto);
  }

  @Get('requests')
  getIncomingRequests(@Req() req: Request) {
    return this.friendService.getIncomingRequests(req.user);
  }
}
