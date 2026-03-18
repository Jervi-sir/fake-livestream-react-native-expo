import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { useLiveSession } from '@/providers/live-session-provider';

function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
}

export default function EndScreen() {
  const { config, resetSession, summary } = useLiveSession();

  useEffect(() => {
    if (!summary || !config) {
      router.replace('/setup');
    }
  }, [config, summary]);

  if (!summary || !config) {
    return null;
  }

  return (
    <LinearGradient colors={['#06070B', '#101219', '#17090D']} style={styles.background}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.heroCard}>
            <View style={styles.heroIcon}>
              <Ionicons name="checkmark" size={28} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>Live ended</Text>
            <Text style={styles.subtitle}>
              Your fake session wrapped with {summary.coinsEarned.toLocaleString()} coins and a peak of {summary.peakViewers.toLocaleString()} viewers.
            </Text>
          </View>

          <View style={styles.grid}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statValue}>{formatDuration(summary.durationSeconds)}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total likes</Text>
              <Text style={styles.statValue}>{summary.totalLikes.toLocaleString()}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Comments</Text>
              <Text style={styles.statValue}>{summary.totalComments.toLocaleString()}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Reached viewers</Text>
              <Text style={styles.statValue}>{summary.totalViewersReached.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Top gifters</Text>
            {(summary.topGifters.length ? summary.topGifters : [{ username: 'No gifters yet', coins: 0 }]).map((gifter, index) => (
              <View key={`${gifter.username}-${index}`} style={styles.gifterRow}>
                <Text style={styles.gifterName}>{index + 1}. {gifter.username}</Text>
                <Text style={styles.gifterCoins}>{gifter.coins.toLocaleString()} coins</Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Session recipe</Text>
            <Text style={styles.recipeText}>Mood: {config.streamMood}</Text>
            <Text style={styles.recipeText}>Interaction: {config.interactionRate}</Text>
            <Text style={styles.recipeText}>Language: {config.commentLanguage}</Text>
            <Text style={styles.recipeText}>Gift frequency: {config.giftFrequency}</Text>
          </View>

          <Pressable
            onPress={() => {
              resetSession();
              router.replace('/setup');
            }}
            style={styles.button}>
            <Text style={styles.buttonText}>Create another fake live</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  safeArea: { flex: 1 },
  content: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  heroCard: {
    borderRadius: 28,
    padding: 22,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF375F',
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    borderRadius: 22,
    padding: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.58)',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  card: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
    gap: 12,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  gifterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gifterName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  gifterCoins: {
    color: '#FFE082',
    fontSize: 14,
    fontWeight: '700',
  },
  recipeText: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 15,
    textTransform: 'capitalize',
  },
  button: {
    marginTop: 'auto',
    minHeight: 58,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF375F',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});
