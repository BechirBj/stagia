import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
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
      throw new ConflictException('Email is already in use');
    }

    const rounds = this.config.get<number>('app.BCRYPT_ROUNDS') ?? 12;
    const passwordHash = await bcrypt.hash(createUserDto.password, rounds);
    const newUser = this.userRepository.create({
      email: createUserDto.email,
      username: createUserDto.username,
      password: passwordHash,
    });

    const savedUser = await this.userRepository.save(newUser);
    return this.toPublicUser(savedUser);
  }

  async findAll() {
    const users = await this.userRepository.find();
    return users.map((user) => this.toPublicUser(user));
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.toPublicUser(user);
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: updateUserDto.email },
      });
      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('Email is already in use');
      }
    }

    const updates: Partial<User> = {};
    if (updateUserDto.email !== undefined) {
      updates.email = updateUserDto.email;
    }
    if (updateUserDto.username !== undefined) {
      updates.username = updateUserDto.username;
    }
    if (updateUserDto.password) {
      const rounds = this.config.get<number>('app.BCRYPT_ROUNDS') ?? 12;
      updates.password = await bcrypt.hash(updateUserDto.password, rounds);
    }

    const updatedUser = this.userRepository.merge(user, updates);
    const savedUser = await this.userRepository.save(updatedUser);
    return this.toPublicUser(savedUser);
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

  private toPublicUser(user: User): Omit<User, 'password'> {
    const { password: _password, ...publicUser } = user;
    return publicUser;
  }
}
