import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-cookie';
import { AuthService } from '../auth.service'; // Import your AuthService for user validation
import cookieParser, { signedCookie } from 'cookie-parser';

@Injectable()
export class CookieStrategy extends PassportStrategy(Strategy, 'cookie') {
  constructor(private readonly authService: AuthService) {
    super({
      cookieName: 'token', // Name of the cookie to extract
      // signed: true,
      // passReqToCallback: true,
    });
  }

  async validate(token: string): Promise<any> {
    const user = await this.authService.validateUserByToken(token);
    if (!user) {
      throw new UnauthorizedException('Invalid or expired token');
    }
    return user;
  }
}
