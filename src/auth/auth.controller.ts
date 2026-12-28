import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req } from '@nestjs/common';
import { Request } from 'express';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { PublicUser } from '../users/users.service';
import { AuthService, LoginResponse } from './auth.service';
import { LoginDto } from './dto/login.dto';

interface AuthenticatedRequest extends Request {
  user: JwtPayload;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto): Promise<LoginResponse> {
    return this.authService.login(dto);
  }

  @Get('me')
  me(@Req() req: AuthenticatedRequest): Promise<PublicUser> {
    return this.authService.getMe(req.user.sub);
  }
}
