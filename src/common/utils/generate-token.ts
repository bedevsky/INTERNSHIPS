import { JwtService } from '@nestjs/jwt';

export function generateAccessToken(
  jwtService: JwtService,
  payload: any
) {
  return jwtService.sign(payload, {
    secret: 'ACCESS_SECRET',
    expiresIn: '15m',
  });
}

export function generateRefreshToken(
  jwtService: JwtService,
  payload: any
) {
  return jwtService.sign(payload, {
    secret: 'REFRESH_SECRET',
    expiresIn: '7d',
  });
}