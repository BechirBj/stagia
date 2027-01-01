export interface AuthenticatedAppUser {
  id: string;
  email: string;
  username: string;
  emailVerified: boolean;
  roles: string[];
}

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: AuthenticatedAppUser;
  }
}
