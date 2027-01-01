import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PasswordHasher } from '@nestjs/authentication';
import { Repository } from 'typeorm';
import { User } from '../user/entities/user.entity.js';
import type { AuthenticatedAppUser } from './auth.types.js';

@Injectable()
export class CredentialsService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(
    email: string,
    password: string,
  ): Promise<AuthenticatedAppUser> {
    const normalizedEmail = this.normalizeEmail(email);
    const existingUser = await this.userRepository.findOne({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const localPart = normalizedEmail.split('@')[0].slice(0, 30);
    const user = this.userRepository.create({
      email: normalizedEmail,
      username: localPart || 'user',
      password: await this.passwordHasher.hash(password),
      emailVerified: false,
    });
    return this.toAuthUser(await this.userRepository.save(user));
  }

  async verify(
    email: string,
    password: string,
  ): Promise<AuthenticatedAppUser | null> {
    const normalizedEmail = this.normalizeEmail(email);
    const user = await this.userRepository.findOne({
      where: { email: normalizedEmail },
    });
    const valid = await this.passwordHasher.verify(password, user?.password);

    if (!valid || !user) {
      return null;
    }

    if (this.passwordHasher.needsRehash(user.password)) {
      user.password = await this.passwordHasher.hash(password);
      await this.userRepository.save(user);
    }

    return this.toAuthUser(user);
  }

  private normalizeEmail(email: string): string {
    return email.trim().normalize('NFC').toLowerCase();
  }

  private toAuthUser(user: User): AuthenticatedAppUser {
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      emailVerified: user.emailVerified,
      roles: [user.role],
    };
  }
}
