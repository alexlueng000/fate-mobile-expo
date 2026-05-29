import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

import { apiClient } from '@/lib/api';
import type { LoginRequest, LoginResponse, User } from '@/types/auth';

const AUTH_TOKEN_KEY = 'fateinsight.auth_token';

export async function loginWithEmail(payload: LoginRequest) {
  return apiClient.post<LoginResponse>('/auth/web/login', payload);
}

export async function getMe(token: string) {
  return apiClient.get<User>('/me', { token });
}

export async function saveAuthToken(token: string) {
  if (Platform.OS === 'web') {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    return;
  }

  await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
}

export async function getAuthToken() {
  if (Platform.OS === 'web') {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }

  return SecureStore.getItemAsync(AUTH_TOKEN_KEY);
}

export async function clearAuthToken() {
  if (Platform.OS === 'web') {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    return;
  }

  await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
}

