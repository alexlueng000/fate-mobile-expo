import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

export default function ChatScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>AI 解读</Text>
        <View style={styles.readingBlock}>
          <View style={styles.anchor} />
          <Text style={styles.readingText}>这里会承接排盘后的第一段解读。</Text>
        </View>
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
  title: {
    color: Colors.light.text,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '600',
  },
  readingBlock: {
    flexDirection: 'row',
    gap: Spacing.three,
    alignItems: 'flex-start',
  },
  anchor: {
    width: 1,
    height: 18,
    marginTop: 5,
    backgroundColor: '#B54434',
  },
  readingText: {
    flex: 1,
    color: Colors.light.text,
    fontSize: 17,
    lineHeight: 29,
  },
});

