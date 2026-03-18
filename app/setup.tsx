import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  defaultLiveConfig,
  giftFrequencyLabels,
  interactionLabels,
  languageLabels,
  moodLabels,
} from '@/constants/live';
import { useLiveSession } from '@/providers/live-session-provider';
import type { CommentLanguage, GiftFrequency, InteractionRate, StreamMood } from '@/types/live';

type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

const interactionOptions: SegmentedOption<InteractionRate>[] = Object.entries(interactionLabels).map(([value, label]) => ({
  value: value as InteractionRate,
  label,
}));

const moodOptions: SegmentedOption<StreamMood>[] = Object.entries(moodLabels).map(([value, label]) => ({
  value: value as StreamMood,
  label,
}));

const languageOptions: SegmentedOption<CommentLanguage>[] = Object.entries(languageLabels).map(([value, label]) => ({
  value: value as CommentLanguage,
  label,
}));

const giftOptions: SegmentedOption<GiftFrequency>[] = Object.entries(giftFrequencyLabels).map(([value, label]) => ({
  value: value as GiftFrequency,
  label,
}));

function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{label}</Text>
      <View style={styles.segmentWrap}>
        {options.map((option) => {
          const active = option.value === value;

          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              style={[styles.segment, active && styles.segmentActive]}>
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{option.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function SetupScreen() {
  const { setConfig, setSummary } = useLiveSession();
  const [averageViewersInput, setAverageViewersInput] = useState(String(defaultLiveConfig.averageViewers));
  const [interactionRate, setInteractionRate] = useState<InteractionRate>(defaultLiveConfig.interactionRate);
  const [streamMood, setStreamMood] = useState<StreamMood>(defaultLiveConfig.streamMood);
  const [commentLanguage, setCommentLanguage] = useState<CommentLanguage>(defaultLiveConfig.commentLanguage);
  const [giftFrequency, setGiftFrequency] = useState<GiftFrequency>(defaultLiveConfig.giftFrequency);
  const [cameraFacing, setCameraFacing] = useState(defaultLiveConfig.cameraFacing === 'front');

  const averageViewers = useMemo(() => {
    const numeric = Number(averageViewersInput.replace(/[^\d]/g, ''));
    return Number.isFinite(numeric) ? Math.max(100, Math.min(50000, numeric || 100)) : 100;
  }, [averageViewersInput]);

  const goLive = () => {
    setSummary(null);
    setConfig({
      averageViewers,
      interactionRate,
      streamMood,
      commentLanguage,
      giftFrequency,
      cameraFacing: cameraFacing ? 'front' : 'back',
    });
    router.push('/live');
  };

  return (
    <LinearGradient colors={['#06070B', '#12131A', '#19090F']} style={styles.background}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.heroCard}>
            <View style={styles.heroTop}>
              <View>
                <Text style={styles.eyebrow}>Fake TikTok Live Studio</Text>
                <Text style={styles.title}>Build the perfect fake session before you hit live.</Text>
              </View>
              <View style={styles.liveBadge}>
                <Text style={styles.liveBadgeText}>LIVE</Text>
              </View>
            </View>
            <Text style={styles.heroText}>
              Real camera preview, fully local fake chat, gifts, viewer waves, and panic-mode spikes for practice.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Average Viewers</Text>
            <View style={styles.viewerInputWrap}>
              <TextInput
                keyboardType="number-pad"
                value={averageViewersInput}
                onChangeText={setAverageViewersInput}
                placeholder="3200"
                placeholderTextColor="rgba(255,255,255,0.35)"
                style={styles.input}
              />
              <View style={styles.viewerPill}>
                <Text style={styles.viewerPillText}>{averageViewers.toLocaleString()} avg</Text>
              </View>
            </View>
          </View>

          <SegmentedControl label="Interaction Rate" options={interactionOptions} value={interactionRate} onChange={setInteractionRate} />
          <SegmentedControl label="Stream Mood / Mode" options={moodOptions} value={streamMood} onChange={setStreamMood} />
          <SegmentedControl label="Language of Comments" options={languageOptions} value={commentLanguage} onChange={setCommentLanguage} />
          <SegmentedControl label="Gift Frequency" options={giftOptions} value={giftFrequency} onChange={setGiftFrequency} />

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Camera</Text>
            <View style={styles.cameraRow}>
              <View>
                <Text style={styles.cameraTitle}>{cameraFacing ? 'Front camera' : 'Back camera'}</Text>
                <Text style={styles.cameraSubtitle}>Switch the real preview used under the live overlay.</Text>
              </View>
              <Switch
                value={cameraFacing}
                onValueChange={setCameraFacing}
                trackColor={{ false: 'rgba(255,255,255,0.18)', true: '#FF375F' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>

          <View style={styles.previewRow}>
            <View style={styles.previewCard}>
              <Ionicons name="people" color="#FFFFFF" size={18} />
              <Text style={styles.previewTitle}>{averageViewers.toLocaleString()} seeded viewers</Text>
              <Text style={styles.previewText}>Viewer count moves with sine waves, random spikes, and dips.</Text>
            </View>
            <View style={styles.previewCard}>
              <Ionicons name="flash" color="#FFFFFF" size={18} />
              <Text style={styles.previewTitle}>Panic button enabled</Text>
              <Text style={styles.previewText}>Tap once during the stream to spike the room 10x for 10 seconds.</Text>
            </View>
          </View>

          <Pressable onPress={goLive} style={styles.goLiveButton}>
            <LinearGradient colors={['#FF375F', '#FF6A3D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.goLiveGradient}>
              <Ionicons name="radio" size={18} color="#FFFFFF" />
              <Text style={styles.goLiveText}>Go Live</Text>
            </LinearGradient>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  safeArea: { flex: 1 },
  content: {
    padding: 18,
    paddingBottom: 36,
    gap: 18,
  },
  heroCard: {
    padding: 20,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    gap: 12,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  eyebrow: {
    color: '#FF7A93',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.3,
    marginBottom: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    maxWidth: 270,
  },
  heroText: {
    color: 'rgba(255,255,255,0.74)',
    fontSize: 15,
    lineHeight: 22,
  },
  liveBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FF375F',
  },
  liveBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  section: {
    gap: 12,
  },
  sectionLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  viewerInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  input: {
    flex: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  viewerPill: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  viewerPillText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  segmentWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  segment: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  segmentActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentText: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: 14,
    fontWeight: '700',
  },
  segmentTextActive: {
    color: '#090A0E',
  },
  cameraRow: {
    borderRadius: 22,
    padding: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
  cameraTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  cameraSubtitle: {
    color: 'rgba(255,255,255,0.58)',
    fontSize: 13,
    lineHeight: 18,
    maxWidth: 240,
  },
  previewRow: {
    flexDirection: 'row',
    gap: 12,
  },
  previewCard: {
    flex: 1,
    borderRadius: 22,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    gap: 10,
  },
  previewTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  previewText: {
    color: 'rgba(255,255,255,0.58)',
    fontSize: 13,
    lineHeight: 18,
  },
  goLiveButton: {
    marginTop: 6,
  },
  goLiveGradient: {
    minHeight: 60,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  goLiveText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});
