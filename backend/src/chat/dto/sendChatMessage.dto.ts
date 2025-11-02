import { IsString } from 'class-validator';

export class SendChatMessageDto {
  @IsString()
  chatId: string;

  @IsString()
  messageText: string;
}
