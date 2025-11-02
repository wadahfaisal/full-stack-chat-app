import { IsString } from 'class-validator';

export class AcceptFriendDto {
  @IsString()
  userId: string;
}
