import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from './../dtos/createUserDTO';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { compare, hash } from 'bcrypt';
import { LoginUserDto } from 'src/dtos/loginUserDTO';
import { PayloadJwtDTO } from 'src/dtos/payloadJwtDTO';
import { User } from 'src/users/user.entity';
import { UsersService } from 'src/users/users.service';
import { LoginResponseDto } from 'src/dtos/loginResponseDTO';
import { RefreshTokensService } from 'src/refresh-tokens/refresh-tokens.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly refreshTokens: RefreshTokensService,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(createUserDto: CreateUserDto): Promise<User | null> {
    createUserDto.password = await hash(createUserDto.password, 12);
    const user = await this.usersService.create(createUserDto);
    return user;
  }

  async signIn(
    loginUserDto: LoginUserDto,
    ip: string,
    userAgent: string,
  ): Promise<LoginResponseDto | null> {
    const passwordDummy =
      '$2b$10$J8Ic/U6L4S2Bh0OeejhGyeCRX66oLuafG36UzTURFYuwZefJyPN0C';

    const user = await this.usersService.getByUsername(loginUserDto.username);

    const match = await compare(
      loginUserDto.password,
      user?.password ? user.password : passwordDummy,
    );

    if (match && user) {
      const payload: PayloadJwtDTO = {
        sub: user.id,
        username: user?.username,
      };

      const response: LoginResponseDto = {
        accessToken: await this.jwtService.signAsync(payload),
        refreshToken: (await this.refreshTokens.create(user.id, ip, userAgent))
          .id,
      };

      return response;
    } else {
      throw new UnauthorizedException();
    }
  }
}
