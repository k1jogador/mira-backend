import { CreateUserDto } from './../dtos/createUserDTO';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRespository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User | null> {
    const user = this.usersRespository.create(createUserDto);
    return await this.usersRespository.save(user);
  }

  async getById(id: string): Promise<User | null> {
    const user = await this.usersRespository.findOneBy({ id });
    return user;
  }
  async getByUsername(username: string): Promise<User | null> {
    const user = await this.usersRespository.findOneBy({ username });
    return user;
  }
}
