import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { API_BASE_URL } from '@/constants/config';
import { Colors, Spacing } from '@/constants/theme';
import { useAuth } from '@/stores/auth-store';

export default function ProfileScreen() {
  const { logout, status, user } = useAuth();
  const displayName = user?.nickname || user?.username || user?.email || '未登录';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>我的</Text>
          <Text style={styles.description}>
            {status === 'authenticated' ? '你的账户已经连接。' : '登录后可保存命盘与对话。'}
          </Text>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>登录状态</Text>
            <Text style={styles.rowValue}>{status === 'authenticated' ? '已登录' : '未登录'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>账户</Text>
            <Text numberOfLines={1} style={styles.rowValue}>
              {displayName}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>用户 ID</Text>
            <Text style={styles.rowValue}>{user?.id ?? '-'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>服务地址</Text>
            <Text numberOfLines={1} style={styles.rowValue}>
              {API_BASE_URL}
            </Text>
          </View>
        </View>

        {status === 'authenticated' ? (
          <Pressable onPress={logout} style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
            <Text style={styles.secondaryButtonText}>退出登录</Text>
          </Pressable>
        ) : (
          <Link href="/login" asChild>
            <Pressable style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
              <Text style={styles.primaryButtonText}>去登录</Text>
            </Pressable>
          </Link>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.two,
    marginBottom: Spacing.one,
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
  section: {
    borderTopWidth: 1,
    borderTopColor: '#E2D8CE',
  },
  row: {
    minHeight: 54,
    borderBottomWidth: 1,
    borderBottomColor: '#E2D8CE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  rowLabel: {
    color: Colors.light.text,
    fontSize: 16,
  },
  rowValue: {
    color: Colors.light.textSecondary,
    flex: 1,
    fontSize: 16,
    textAlign: 'right',
  },
  primaryButton: {
    minHeight: 48,
    borderRadius: 4,
    backgroundColor: '#B54434',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFF7F0',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    minHeight: 48,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D2C4B7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#B54434',
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.72,
  },
});

