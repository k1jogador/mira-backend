import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Headers,
  Ip,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { CreateUserDto } from 'src/dtos/createUserDTO';
import { AuthService } from './auth.service';
import { LoginUserDto } from 'src/dtos/loginUserDTO';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Post('signup')
  async signUp(@Body() createUserDto: CreateUserDto) {
    return await this.authService.signUp(createUserDto);
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @Post('signin')
  async signIn(
    @Body() loginUserDto: LoginUserDto,
    @Ip() ip: string,
    @Headers('user-agent') userAgent: string,
  ) {
    return await this.authService.signIn(loginUserDto, ip, userAgent);
  }
}
