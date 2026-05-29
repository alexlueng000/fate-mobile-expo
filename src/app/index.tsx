import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { API_BASE_URL } from '@/constants/config';
import { Colors, Spacing } from '@/constants/theme';

const actions = [
  { href: '/login', title: '登录', description: '进入你的个人命盘空间' },
  { href: '/bazi', title: '八字排盘', description: '录入出生信息，生成四柱' },
  { href: '/chat', title: 'AI 解读', description: '围绕命盘展开一次对话' },
  { href: '/profile', title: '我的', description: '查看账户与服务状态' },
] as const;

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.brandMark} />
          <View>
            <View style={styles.kicker}>
              <View style={styles.kickerLine} />
            </View>
            <View style={styles.titleBlock}>
              <Link href="/bazi" asChild>
                <Pressable>
                  <View>
                    <TextTitle>看清你是谁</TextTitle>
                    <TextBody>以八字为入口，让命盘成为一面可以反复对话的镜子。</TextBody>
                  </View>
                </Pressable>
              </Link>
            </View>
          </View>
        </View>

        <View style={styles.actionList}>
          {actions.map((action) => (
            <Link key={action.href} href={action.href} asChild>
              <Pressable style={({ pressed }) => [styles.actionItem, pressed && styles.pressed]}>
                <View>
                  <TextActionTitle>{action.title}</TextActionTitle>
                  <TextActionDescription>{action.description}</TextActionDescription>
                </View>
                <TextArrow>›</TextArrow>
              </Pressable>
            </Link>
          ))}
        </View>

        <View style={styles.endpointBox}>
          <TextMeta>API</TextMeta>
          <TextEndpoint>{API_BASE_URL}</TextEndpoint>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function TextTitle({ children }: { children: string }) {
  return <ViewText style={styles.title}>{children}</ViewText>;
}

function TextBody({ children }: { children: string }) {
  return <ViewText style={styles.body}>{children}</ViewText>;
}

function TextActionTitle({ children }: { children: string }) {
  return <ViewText style={styles.actionTitle}>{children}</ViewText>;
}

function TextActionDescription({ children }: { children: string }) {
  return <ViewText style={styles.actionDescription}>{children}</ViewText>;
}

function TextArrow({ children }: { children: string }) {
  return <ViewText style={styles.arrow}>{children}</ViewText>;
}

function TextMeta({ children }: { children: string }) {
  return <ViewText style={styles.meta}>{children}</ViewText>;
}

function TextEndpoint({ children }: { children: string }) {
  return <ViewText style={styles.endpoint}>{children}</ViewText>;
}

function ViewText({ children, style }: { children: string; style: object }) {
  return <Text style={style}>{children}</Text>;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.five,
  },
  header: {
    gap: Spacing.four,
  },
  brandMark: {
    width: 28,
    height: 28,
    borderRadius: 3,
    backgroundColor: '#B54434',
  },
  kicker: {
    height: 18,
    justifyContent: 'center',
  },
  kickerLine: {
    width: 40,
    height: 1,
    backgroundColor: '#B54434',
  },
  titleBlock: {
    gap: Spacing.three,
  },
  title: {
    color: Colors.light.text,
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '600',
  },
  body: {
    color: Colors.light.textSecondary,
    fontSize: 17,
    lineHeight: 29,
  },
  actionList: {
    gap: Spacing.two,
  },
  actionItem: {
    minHeight: 68,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E2D8CE',
    backgroundColor: Colors.light.backgroundElement,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  pressed: {
    opacity: 0.72,
  },
  actionTitle: {
    color: Colors.light.text,
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '600',
  },
  actionDescription: {
    color: Colors.light.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 2,
  },
  arrow: {
    color: '#B54434',
    fontSize: 28,
    lineHeight: 28,
  },
  endpointBox: {
    borderTopWidth: 1,
    borderTopColor: '#E2D8CE',
    paddingTop: Spacing.three,
    gap: Spacing.one,
  },
  meta: {
    color: Colors.light.textSecondary,
    fontSize: 12,
    letterSpacing: 0.8,
    fontWeight: '600',
  },
  endpoint: {
    color: Colors.light.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
});
