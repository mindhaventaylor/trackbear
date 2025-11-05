import { cookies } from 'next/headers';
import type { User } from './types';

const SESSION_COOKIE_NAME = 'trackbear_session';

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionData = cookieStore.get(SESSION_COOKIE_NAME);
  
  if (!sessionData) {
    return null;
  }
  
  try {
    const user = JSON.parse(sessionData.value);
    return user;
  } catch {
    return null;
  }
}

export function validateUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
  return usernameRegex.test(username);
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}
