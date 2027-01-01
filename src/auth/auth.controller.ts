import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { CurrentUser, Public, SignInService } from '@nestjs/authentication';
import { SignInDto, SignUpDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';
import type { AuthenticatedAppUser } from './auth.types.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
  ) {}

  @Post('sign-up')
  @Public()
  async signUp(@Body() body: SignUpDto): Promise<AuthenticatedAppUser> {
    const user = await this.credentialsService.register(
      body.email,
      body.password,
    );
    await this.signInService.signIn(user.id, { method: 'password' });
    return user;
  }

  @Post('sign-in')
  @Public()
  @HttpCode(200)
  async signIn(@Body() body: SignInDto) {
    const user = await this.credentialsService.verify(
      body.email,
      body.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    await this.signInService.signIn(user.id, { method: 'password' });
    return {
      mfaRequired: false,
      user,
    };
  }

  @Post('sign-out')
  @HttpCode(200)
  async signOut() {
    await this.signInService.signOut();
    return { message: 'Signed out successfully' };
  }

  @Get('me')
  me(@CurrentUser() user: AuthenticatedAppUser) {
    return user;
  }
}
