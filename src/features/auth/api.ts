import { api } from '../../lib/api';
import { userRoles, type AuthUser, type UserRole } from '../../types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginSession {
  token: string;
  user: AuthUser;
}

interface LoginResponse {
  accessToken?: string;
  access_token?: string;
  user?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === 'string' &&
    userRoles.includes(value as UserRole)
  );
}

function decodeTokenClaims(token: string): Record<string, unknown> {
  const payload = token.split('.')[1];

  if (!payload) {
    throw new Error('El servidor devolvió un token no válido.');
  }

  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(
      atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')),
    ) as unknown;

    return isRecord(decoded) ? decoded : {};
  } catch {
    throw new Error('No se pudo interpretar la sesión recibida.');
  }
}

export const authApi = {
  async login(credentials: LoginCredentials): Promise<LoginSession> {
    const { data } = await api.post<LoginResponse>('/auth/login', credentials);
    const token = data.accessToken ?? data.access_token;

    if (!token) {
      throw new Error('La respuesta de acceso no incluye un token.');
    }

    const claims = decodeTokenClaims(token);
    const apiUser = isRecord(data.user) ? data.user : {};
    const roleValue = apiUser.role ?? claims.role;

    if (!isUserRole(roleValue)) {
      throw new Error('La cuenta no tiene un rol compatible con la aplicación.');
    }

    const userId = apiUser.id ?? claims.sub;

    if (typeof userId !== 'string' || userId.length === 0) {
      throw new Error('La respuesta de acceso no incluye el identificador de usuario.');
    }

    const emailValue = apiUser.email;
    const nameValue = apiUser.fullName ?? apiUser.name;

    return {
      token,
      user: {
        id: userId,
        email:
          typeof emailValue === 'string' ? emailValue : credentials.email,
        fullName:
          typeof nameValue === 'string' && nameValue.length > 0
            ? nameValue
            : typeof emailValue === 'string'
              ? emailValue
              : credentials.email,
        role: roleValue,
      },
    };
  },
  async me(): Promise<AuthUser> {
    const { data } = await api.get<AuthUser>('/auth/me');
    return data;
  },
};
