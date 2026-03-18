import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import LottieView from 'lottie-react-native';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn } from 'react-native-reanimated';

import type { LiveGift } from '@/types/live';

const giftEmoji: Record<string, string> = {
  Rose: '🌹',
  TikTok: '🪙',
  Panda: '🐼',
  Perfume: '✨',
  'Drama Queen': '👑',
  Galaxy: '🌌',
  Lion: '🦁',
  Universe: '🌠',
};

export function GiftOverlay({ gift }: { gift: LiveGift | null }) {
  useEffect(() => {
    if (!gift) {
      return;
    }

    const hapticStyle = gift.size === 'large' ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Medium;
    Haptics.impactAsync(hapticStyle).catch(() => undefined);
  }, [gift]);

  if (!gift) {
    return null;
  }

  if (gift.size === 'small') {
    return (
      <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(300)} style={styles.smallBanner}>
        <Text style={styles.smallEmoji}>{giftEmoji[gift.name] ?? '🎁'}</Text>
        <Text style={styles.smallText}>{gift.username} sent {gift.name}</Text>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(380)} style={styles.overlay}>
      <LottieView autoPlay loop={gift.size === 'large'} source={require('@/assets/lottie/gift-burst.json')} style={styles.lottie} />
      <Animated.View entering={ZoomIn.duration(250)} style={[styles.card, gift.size === 'large' ? styles.largeCard : styles.mediumCard]}>
        <View style={styles.iconWrap}>
          <Text style={styles.iconText}>{giftEmoji[gift.name] ?? '🎁'}</Text>
        </View>
        <Text style={styles.callout}>{gift.username} sent a {gift.name}!</Text>
        <Text style={styles.coinText}>+{gift.coins.toLocaleString()} coins</Text>
        {gift.size === 'large' ? <Ionicons name="sparkles" color="#FFFFFF" size={18} /> : null}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  lottie: {
    ...StyleSheet.absoluteFillObject,
  },
  card: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 18,
    backgroundColor: 'rgba(8, 8, 14, 0.76)',
  },
  mediumCard: {
    width: '72%',
  },
  largeCard: {
    width: '82%',
    minHeight: 220,
    backgroundColor: 'rgba(255, 34, 94, 0.34)',
  },
  iconWrap: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  iconText: {
    fontSize: 34,
  },
  callout: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  coinText: {
    color: '#FFE082',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  smallBanner: {
    position: 'absolute',
    left: 16,
    bottom: 130,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 69, 108, 0.86)',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  smallEmoji: {
    fontSize: 20,
  },
  smallText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
