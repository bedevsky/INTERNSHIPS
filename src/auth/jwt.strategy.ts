import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { JWT } from './inject-key';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  ignoreExpiration: false,
  secretOrKey: 'ACCESS_SECRET', 
});
  }

  async validate(payload: any) {
  // console.log("JWT payload:", payload);
  return {
    id: payload.sub,
    email: payload.email,
    role: payload.role,
  };
}
}