import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  AuthenticationRegistry,
  SessionCookieProvider,
  type SessionRecord,
} from '@nestjs/authentication';
import { Repository } from 'typeorm';
import { User } from '../user/entities/user.entity.js';
import type { AuthenticatedAppUser } from './auth.types.js';

@Injectable()
export class SessionAuth extends SessionCookieProvider<AuthenticatedAppUser> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerProvider(this);
  }

  async validate(session: SessionRecord): Promise<AuthenticatedAppUser | null> {
    const user = await this.userRepository.findOne({
      where: { id: session.userId },
    });
    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      emailVerified: user.emailVerified,
      roles: [user.role],
    };
  }
}
