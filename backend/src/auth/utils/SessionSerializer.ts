import { PassportSerializer } from '@nestjs/passport';
import { AuthService } from '../auth.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionSerializer extends PassportSerializer {
  constructor(private readonly authService: AuthService) {
    super();
  }

  serializeUser(user: any, done: (err, user: any) => void) {
    const { password, ...rest } = user;
    console.log('Serialize User', user);
    // delete user.password;
    done(null, rest);
  }

  async deserializeUser(payload: any, done: (err, user: any) => void) {
    const user = await this.authService.findUserById(payload.id);
    console.log('Deserialize User', user);
    return user ? done(null, user) : done(null, null);
  }
}
