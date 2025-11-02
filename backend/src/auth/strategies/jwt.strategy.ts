import { ConfigurableModuleOptionsFactory, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

export interface Payload {
  userId: string;
  email: string;
  name: string;
  iat: number;
  exp: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    super({
      // jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // jwtFromRequest: ExtractJwt.fromBodyField('token'),
      jwtFromRequest: ExtractJwt.fromUrlQueryParameter('token'),

      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
      // secretOrKey: configService.get<string>(''),
    });
    // })
  }

  validate(payload: Payload) {
    return payload;
  }
}
