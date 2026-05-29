import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';
import { ApiError } from '@/lib/api';
import { calcPaipan } from '@/lib/bazi';
import { useAuth } from '@/stores/auth-store';
import type { BaziMingpan, CalendarType, Gender, GanzhiPillar } from '@/types/bazi';

const pillarLabels = [
  { key: 'year', label: '年柱' },
  { key: 'month', label: '月柱' },
  { key: 'day', label: '日柱' },
  { key: 'hour', label: '时柱' },
] as const;

export default function BaziScreen() {
  const { token } = useAuth();
  const [gender, setGender] = useState<Gender>('男');
  const [calendar, setCalendar] = useState<CalendarType>('gregorian');
  const [birthDate, setBirthDate] = useState('1990-08-15');
  const [birthTime, setBirthTime] = useState('14:30');
  const [birthplace, setBirthplace] = useState('北京');
  const [mingpan, setMingpan] = useState<BaziMingpan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = useMemo(
    () =>
      /^\d{4}-\d{2}-\d{2}$/.test(birthDate.trim()) &&
      /^\d{2}:\d{2}$/.test(birthTime.trim()) &&
      birthplace.trim().length > 0 &&
      !isSubmitting,
    [birthDate, birthTime, birthplace, isSubmitting],
  );

  async function handleSubmit() {
    if (!canSubmit) {
      setError('请按格式填写出生日期、时间和地点');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const result = await calcPaipan(
        {
          gender,
          calendar,
          birth_date: birthDate.trim(),
          birth_time: birthTime.trim(),
          birthplace: birthplace.trim(),
          use_true_solar: true,
        },
        token,
      );
      setMingpan(result);
    } catch (err) {
      if (err instanceof ApiError || err instanceof Error) {
        setError(err.message);
      } else {
        setError('排盘失败，请稍后再试');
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
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>八字排盘</Text>
            <Text style={styles.description}>录入出生信息，生成用于解读的四柱命盘。</Text>
          </View>

          <View style={styles.form}>
            <SegmentedControl
              label="性别"
              options={[
                { label: '男', value: '男' },
                { label: '女', value: '女' },
              ]}
              value={gender}
              onChange={setGender}
            />

            <SegmentedControl
              label="历法"
              options={[
                { label: '公历', value: 'gregorian' },
                { label: '农历', value: 'lunar' },
              ]}
              value={calendar}
              onChange={setCalendar}
            />

            <Field
              label="出生日期"
              onChangeText={setBirthDate}
              placeholder="YYYY-MM-DD"
              value={birthDate}
            />
            <Field
              label="出生时间"
              onChangeText={setBirthTime}
              placeholder="HH:MM"
              value={birthTime}
            />
            <Field
              label="出生地"
              onChangeText={setBirthplace}
              placeholder="例如：北京"
              value={birthplace}
            />

            <Text style={styles.hint}>已默认启用真太阳时校正。</Text>
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
              disabled={!canSubmit}
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.primaryButton,
                !canSubmit && styles.disabledButton,
                pressed && canSubmit && styles.pressed,
              ]}>
              <Text style={styles.primaryButtonText}>{isSubmitting ? '排盘中...' : '生成命盘'}</Text>
            </Pressable>
          </View>

          {mingpan ? <MingpanResult mingpan={mingpan} /> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<{ label: string; value: T }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.segmented}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              style={({ pressed }) => [
                styles.segment,
                selected && styles.segmentSelected,
                pressed && styles.pressed,
              ]}>
              <Text style={[styles.segmentText, selected && styles.segmentTextSelected]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Field({
  label,
  onChangeText,
  placeholder,
  value,
}: {
  label: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  value: string;
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9B9087"
        style={styles.input}
        value={value}
      />
    </View>
  );
}

function MingpanResult({ mingpan }: { mingpan: BaziMingpan }) {
  return (
    <View style={styles.result}>
      <View style={styles.resultHeader}>
        <Text style={styles.resultTitle}>命盘结果</Text>
        <Text style={styles.resultMeta}>{mingpan.solar_date}</Text>
      </View>

      <View style={styles.pillarGrid}>
        {pillarLabels.map((item) => (
          <PillarCard
            key={item.key}
            label={item.label}
            pillar={mingpan.four_pillars[item.key]}
          />
        ))}
      </View>

      <View style={styles.dayunSection}>
        <Text style={styles.sectionTitle}>大运</Text>
        <View style={styles.dayunList}>
          {mingpan.dayun.slice(0, 8).map((item, index) => (
            <View key={`${item.start_year}-${index}`} style={styles.dayunItem}>
              <Text style={styles.dayunYear}>{item.start_year}</Text>
              <Text style={styles.dayunAge}>{item.age}岁起</Text>
              <Text style={styles.dayunPillar}>{formatPillar(item.pillar)}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function PillarCard({ label, pillar }: { label: string; pillar: GanzhiPillar }) {
  return (
    <View style={styles.pillarCard}>
      <Text style={styles.pillarLabel}>{label}</Text>
      <Text style={styles.pillarStem}>{pillar[0] ?? '-'}</Text>
      <Text style={styles.pillarBranch}>{pillar[1] ?? '-'}</Text>
    </View>
  );
}

function formatPillar(pillar: GanzhiPillar) {
  return pillar.length ? pillar.join('') : '-';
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
    padding: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.four,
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
  segmented: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  segment: {
    minHeight: 44,
    flex: 1,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E2D8CE',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.light.backgroundElement,
  },
  segmentSelected: {
    borderColor: '#B54434',
    backgroundColor: '#EFE7DE',
  },
  segmentText: {
    color: Colors.light.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  segmentTextSelected: {
    color: '#B54434',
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
  hint: {
    color: Colors.light.textSecondary,
    fontSize: 14,
    lineHeight: 21,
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
  primaryButtonText: {
    color: '#FFF7F0',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.48,
  },
  pressed: {
    opacity: 0.72,
  },
  result: {
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E2D8CE',
    backgroundColor: Colors.light.backgroundElement,
    padding: Spacing.three,
    gap: Spacing.four,
  },
  resultHeader: {
    gap: Spacing.one,
  },
  resultTitle: {
    color: Colors.light.text,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
  },
  resultMeta: {
    color: Colors.light.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  pillarGrid: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E2D8CE',
  },
  pillarCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.three,
    gap: Spacing.one,
    borderRightWidth: 1,
    borderRightColor: '#E2D8CE',
  },
  pillarLabel: {
    color: Colors.light.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  pillarStem: {
    color: Colors.light.text,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '600',
  },
  pillarBranch: {
    color: Colors.light.text,
    fontSize: 22,
    lineHeight: 28,
  },
  dayunSection: {
    gap: Spacing.two,
  },
  sectionTitle: {
    color: Colors.light.text,
    fontSize: 17,
    fontWeight: '600',
  },
  dayunList: {
    gap: Spacing.two,
  },
  dayunItem: {
    minHeight: 44,
    borderTopWidth: 1,
    borderTopColor: '#E2D8CE',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  dayunYear: {
    color: Colors.light.text,
    width: 52,
    fontSize: 15,
    fontWeight: '600',
  },
  dayunAge: {
    color: Colors.light.textSecondary,
    flex: 1,
    fontSize: 14,
  },
  dayunPillar: {
    color: '#B54434',
    fontSize: 16,
    fontWeight: '600',
  },
});

