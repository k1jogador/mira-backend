import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshToken } from './refresh-token.entity';
import { Repository } from 'typeorm';

import { ConfigService } from '@nestjs/config';

@Injectable()
export class RefreshTokensService {
  constructor(
    @InjectRepository(RefreshToken)
    private readonly refreshTokensRepository: Repository<RefreshToken>,

    private readonly configService: ConfigService,
  ) {}

  async create(userId: string, ip, userAgent) {
    const ttl = Number(this.configService.get('REFRESH_TTL'));
    const expiresAt = new Date(Date.now() + ttl);

    const refreshToken = this.refreshTokensRepository.create({
      expiresAt: expiresAt,
      user: { id: userId },
      ip: ip,
      userAgent: userAgent,
    });
    return await this.refreshTokensRepository.save(refreshToken);
  }
}
