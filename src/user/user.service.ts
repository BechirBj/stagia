import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ExceptionHandler } from '@nestjs/core/errors/exception-handler.js';
import bcrypt from 'bcryptjs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });
    if (user) {
      throw new ExceptionHandler();
    }
    try {
      const rounds = this.config.get<number>('app.BCRYPT_ROUNDS') ?? 12;
      const passwordHash = await bcrypt.hash(createUserDto.password, rounds);
      const user = this.userRepository.create({
        email: createUserDto.email,
        username: createUserDto.username,
        password: passwordHash,
      });
      return await this.userRepository.save(user);
    } catch (error) {
      throw new Error('Error creating user');
    }
  }

  findAll() {
    return this.userRepository.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  async remove(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException();
    }

    await this.userRepository.remove(user);

    return {
      message: 'User deleted successfully',
    };
  }
}
