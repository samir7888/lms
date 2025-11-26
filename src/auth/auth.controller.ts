import { Body, Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Get('register')
  register(@Body() registerUserDto: any) {
    return this.authservice.register(registerUserDto);
  }
}
