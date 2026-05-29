import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';
import { ApiError } from '@/lib/api';
import { useAuth } from '@/stores/auth-store';

export default function LoginScreen() {
  const { login, status } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = email.trim().length > 0 && password.length >= 6 && !isSubmitting;

  async function handleSubmit() {
    if (!canSubmit) {
      setError('请输入邮箱和至少 6 位密码');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await login({ email: email.trim(), password });
      router.replace('/profile');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('登录失败，请稍后再试');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={styles.keyboardView}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>登录</Text>
            <Text style={styles.description}>用邮箱进入你的命盘空间。</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>邮箱</Text>
              <TextInput
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor="#9B9087"
                style={styles.input}
                textContentType="emailAddress"
                value={email}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>密码</Text>
              <TextInput
                autoComplete="password"
                onChangeText={setPassword}
                placeholder="至少 6 位"
                placeholderTextColor="#9B9087"
                secureTextEntry
                style={styles.input}
                textContentType="password"
                value={password}
              />
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
              disabled={!canSubmit}
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.primaryButton,
                (!canSubmit || status === 'loading') && styles.disabledButton,
                pressed && canSubmit && styles.pressed,
              ]}>
              <Text style={styles.primaryButtonText}>{isSubmitting ? '登录中...' : '登录'}</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.five,
  },
  header: {
    gap: Spacing.two,
  },
  title: {
    color: Colors.light.text,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '600',
  },
  description: {
    color: Colors.light.textSecondary,
    fontSize: 16,
    lineHeight: 27,
  },
  form: {
    gap: Spacing.three,
  },
  fieldGroup: {
    gap: Spacing.two,
  },
  label: {
    color: Colors.light.text,
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    minHeight: 48,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E2D8CE',
    backgroundColor: Colors.light.backgroundElement,
    color: Colors.light.text,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  error: {
    color: '#B54434',
    fontSize: 14,
    lineHeight: 21,
  },
  primaryButton: {
    minHeight: 48,
    borderRadius: 4,
    backgroundColor: '#B54434',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.48,
  },
  pressed: {
    opacity: 0.72,
  },
  primaryButtonText: {
    color: '#FFF7F0',
    fontSize: 16,
    fontWeight: '600',
  },
});

