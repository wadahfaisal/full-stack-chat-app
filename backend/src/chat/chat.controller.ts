import { CookieAuthGuard } from 'src/auth/guards/cookie.guard';
import { ChatService } from './chat.service';
import { SendChatMessageDto } from './dto';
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

@Controller('chats')
@UseGuards(CookieAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('message')
  @HttpCode(HttpStatus.CREATED)
  sendChatMessage(
    @Req() req: Request,
    @Body() sendMessageDto: SendChatMessageDto,
  ) {
    return this.chatService.sendChatMessage(req.user, sendMessageDto);
  }

  @Get()
  getAllChats(@Req() req: Request) {
    return this.chatService.getAllChats(req.user);
  }

  @Get(':id/partner')
  getChatPartner(@Req() req: Request, @Param('id') chatId: string) {
    return this.chatService.getChatPartner(req.user, chatId);
  }

  @Get(':id/messages')
  getChatMessages(@Param('id') chatId: string) {
    return this.chatService.getChatMessages(chatId);
  }
}
