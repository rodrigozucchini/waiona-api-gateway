import { Observable } from 'rxjs';

export interface MessageResponse {
  message: string;
}

export interface UserProfile {
  id: number;
  name: string;
  lastName: string;
  avatar?: string;
}

export interface GrpcUser {
  id: number;
  email: string;
  isActive: boolean;
  role?: string;
  profile: UserProfile;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  user: GrpcUser;
  access_token: string;
  refresh_token: string;
}

export interface VerifyResponse {
  sub: number;
  role?: string;
}

export interface TokenPairResponse {
  access_token: string;
  refresh_token: string;
}

export interface AuthServiceClient {
  register(data: {
    email: string;
    password: string;
    name: string;
    lastName: string;
    avatar?: string;
  }): Observable<MessageResponse>;

  activate(data: { token: string }): Observable<MessageResponse>;

  login(data: { email: string; password: string }): Observable<LoginResponse>;

  verify(data: { token: string }): Observable<VerifyResponse>;

  refresh(data: { refresh_token: string }): Observable<TokenPairResponse>;

  logout(data: { refresh_token: string }): Observable<MessageResponse>;

  forgotPassword(data: { email: string }): Observable<MessageResponse>;

  resetPassword(data: {
    token: string;
    password: string;
  }): Observable<MessageResponse>;

  changePassword(data: {
    userId: number;
    currentPassword: string;
    newPassword: string;
  }): Observable<MessageResponse>;

  logoutAll(data: { userId: number }): Observable<MessageResponse>;
}
