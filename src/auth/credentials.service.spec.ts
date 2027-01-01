import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PasswordHasher } from '@nestjs/authentication';
import { describe, beforeEach, expect, it, vi } from 'vitest';
import { User } from '../user/entities/user.entity.js';
import { CredentialsService } from './credentials.service.js';

describe('CredentialsService', () => {
  let service: CredentialsService;

  const repository = {
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  };

  const passwordHasher = {
    hash: vi.fn(),
    verify: vi.fn(),
    needsRehash: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CredentialsService,
        {
          provide: getRepositoryToken(User),
          useValue: repository,
        },
        {
          provide: PasswordHasher,
          useValue: passwordHasher,
        },
      ],
    }).compile();

    service = module.get(CredentialsService);
  });

  it('registers a normalized user with a hashed password', async () => {
    const user = {
      id: 'user-1',
      email: 'test@example.com',
      username: 'test',
      password: 'hashed-password',
      emailVerified: false,
      role: 'student',
    } as User;

    repository.findOne.mockResolvedValue(null);
    passwordHasher.hash.mockResolvedValue('hashed-password');
    repository.create.mockReturnValue(user);
    repository.save.mockResolvedValue(user);

    const result = await service.register(
      '  TEST@Example.com ',
      'a-very-secure-password',
    );

    expect(repository.findOne).toHaveBeenCalledWith({
      where: { email: 'test@example.com' },
    });
    expect(passwordHasher.hash).toHaveBeenCalledWith('a-very-secure-password');
    expect(repository.create).toHaveBeenCalledWith({
      email: 'test@example.com',
      username: 'test',
      password: 'hashed-password',
      emailVerified: false,
    });
    expect(result).toEqual({
      id: 'user-1',
      email: 'test@example.com',
      username: 'test',
      emailVerified: false,
      roles: ['student'],
    });
  });

  it('rejects an email that is already registered', async () => {
    repository.findOne.mockResolvedValue({ id: 'existing-user' });

    await expect(
      service.register('test@example.com', 'a-very-secure-password'),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('returns null for invalid credentials', async () => {
    repository.findOne.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
      password: 'hashed-password',
    } as User);
    passwordHasher.verify.mockResolvedValue(false);

    await expect(
      service.verify('test@example.com', 'wrong-password'),
    ).resolves.toBeNull();
  });

  it('upgrades a password hash when the configured cost changes', async () => {
    const user = {
      id: 'user-1',
      email: 'test@example.com',
      username: 'test',
      password: 'old-hash',
      emailVerified: false,
      role: 'student',
    } as User;

    repository.findOne.mockResolvedValue(user);
    passwordHasher.verify.mockResolvedValue(true);
    passwordHasher.needsRehash.mockReturnValue(true);
    passwordHasher.hash.mockResolvedValue('new-hash');
    repository.save.mockResolvedValue(user);

    const result = await service.verify(
      'test@example.com',
      'a-very-secure-password',
    );

    expect(passwordHasher.hash).toHaveBeenCalledWith('a-very-secure-password');
    expect(repository.save).toHaveBeenCalledWith(
      expect.objectContaining({ password: 'new-hash' }),
    );
    expect(result?.id).toBe('user-1');
  });
});
