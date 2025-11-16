import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}

  @Post('signup')
  signup(@Body() dto: any) {
    return this.service.signup(dto);
  }

  @Post('login')
  login(@Body() dto: any) {
    return this.service.login(dto);
  }
}
