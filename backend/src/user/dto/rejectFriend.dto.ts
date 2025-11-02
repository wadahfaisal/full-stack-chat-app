import { IsString } from 'class-validator';

export class RejectFriendDto {
  @IsString()
  userId: string;
}
