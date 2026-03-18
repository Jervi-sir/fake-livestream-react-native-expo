import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';

import { CommentBubble } from '@/components/live/comment-bubble';
import { FloatingHeart } from '@/components/live/floating-heart';
import { GiftOverlay } from '@/components/live/gift-overlay';
import { useInteractionEngine } from '@/hooks/use-interaction-engine';
import { useLiveSession } from '@/providers/live-session-provider';

function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
}

export default function LiveScreen() {
  const { config, setSummary } = useLiveSession();
  const [permission, requestPermission] = useCameraPermissions();
  const [giftVisible, setGiftVisible] = useState(true);
  const [giftDismissKey, setGiftDismissKey] = useState<string | null>(null);
  const [commentsVisible, setCommentsVisible] = useState(true);

  const engine = useInteractionEngine(
    config ?? {
      averageViewers: 100,
      interactionRate: 'low',
      streamMood: 'chill',
      commentLanguage: 'english',
      giftFrequency: 'rare',
      cameraFacing: 'front',
    },
    Boolean(config),
  );

  useEffect(() => {
    if (!config) {
      router.replace('/setup');
    }
  }, [config]);

  useEffect(() => {
    if (!engine.latestGift || engine.latestGift.id === giftDismissKey) {
      return;
    }

    setGiftVisible(true);
    const timeout = setTimeout(() => {
      setGiftVisible(false);
      setGiftDismissKey(engine.latestGift?.id ?? null);
    }, engine.latestGift.size === 'large' ? 3800 : 2200);

    return () => clearTimeout(timeout);
  }, [engine.latestGift, giftDismissKey]);

  const visibleComments = useMemo(() => engine.comments.slice(-7), [engine.comments]);
  const visibleNotices = useMemo(() => engine.notices.slice(-3), [engine.notices]);

  const endLive = () => {
    setSummary(engine.summary);
    router.replace('/end');
  };

  if (!config) {
    return null;
  }

  if (!permission) {
    return <View style={styles.loadingScreen} />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionScreen}>
        <Text style={styles.permissionTitle}>Camera access is required for the fake live preview.</Text>
        <Pressable onPress={requestPermission} style={styles.permissionButton}>
          <Text style={styles.permissionButtonText}>Enable Camera</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.screen}>
      <CameraView style={StyleSheet.absoluteFill} facing={config.cameraFacing} />
      <LinearGradient colors={['rgba(0,0,0,0.38)', 'transparent', 'rgba(0,0,0,0.64)']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topBar}>
          <View style={styles.topLeftCluster}>
            <Animated.View entering={FadeIn.duration(220)} style={styles.liveCapsule}>
              <View style={styles.dot} />
              <Text style={styles.liveCapsuleText}>LIVE</Text>
            </Animated.View>
            <View style={styles.metricPill}>
              <Ionicons name="eye" size={14} color="#FFFFFF" />
              <Text style={styles.metricText}>{engine.viewerCount.toLocaleString()}</Text>
            </View>
            <View style={styles.metricPill}>
              <Text style={styles.metricText}>{formatDuration(engine.durationSeconds)}</Text>
            </View>
          </View>

          <View style={styles.topRightCluster}>
            <View style={styles.coinPill}>
              <Text style={styles.coinText}>{engine.coinsEarned.toLocaleString()} coins</Text>
            </View>
            {['share-social', 'remove', 'close'].map((icon) => (
              <Pressable key={icon} onPress={icon === 'close' ? endLive : undefined} style={styles.iconButton}>
                <Ionicons name={icon as 'share-social' | 'remove' | 'close'} size={16} color="#FFFFFF" />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.leftColumn}>
            {commentsVisible ? (
              <>
                <Animated.View layout={LinearTransition.springify()} style={styles.noticeWrap}>
                  {visibleNotices.map((notice) => (
                    <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(220)} key={notice.id} style={styles.noticePill}>
                      <Text style={styles.noticeText}>{notice.text}</Text>
                    </Animated.View>
                  ))}
                </Animated.View>

                <View style={styles.commentColumn}>
                  {visibleComments.map((comment) => (
                    <CommentBubble key={comment.id} comment={comment} />
                  ))}
                </View>
              </>
            ) : (
              <View style={styles.hiddenCommentsPill}>
                <Ionicons name="eye-off" size={14} color="#FFFFFF" />
                <Text style={styles.hiddenCommentsText}>Comments hidden</Text>
              </View>
            )}
          </View>

          <View style={styles.rightColumn}>
            <View style={styles.hostChip}>
              <View style={styles.hostAvatar} />
              <View>
                <Text style={styles.hostName}>you_live_now</Text>
                <Text style={styles.hostSub}>fake practice stream</Text>
              </View>
            </View>

            <Pressable style={styles.followButton}>
              <Ionicons name="heart" size={18} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.sideMetric}>{Math.max(1, Math.round(engine.totalLikes / 10)).toLocaleString()}</Text>

            <Pressable style={styles.sideButton}>
              <Ionicons name="heart" size={20} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.sideMetric}>{engine.totalLikes.toLocaleString()}</Text>

            <Pressable style={styles.sideButton}>
              <Ionicons name="gift" size={20} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.sideMetric}>{Math.max(1, engine.coinsEarned)}</Text>

            <Pressable style={styles.sideButton}>
              <Ionicons name="share-social" size={20} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.sideMetric}>Share</Text>

            <Pressable onPress={engine.triggerPanic} style={[styles.panicButton, engine.panicActive && styles.panicButtonActive]}>
              <Text style={styles.panicText}>{engine.panicActive ? 'PANIC x10' : 'PANIC'}</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.bottomBarWrap}>
          <View style={styles.bottomBar}>
            <View style={styles.commentInputFake}>
              <Text style={styles.placeholder}>Say something nice...</Text>
            </View>

            <Pressable onPress={() => setCommentsVisible((current) => !current)} style={styles.bottomIconButton}>
              <Ionicons name={commentsVisible ? 'chatbubble-ellipses' : 'chatbubble-outline'} size={18} color="#FFFFFF" />
            </Pressable>
            <Pressable style={styles.bottomIconButton}>
              <Text style={styles.bottomIcon}>🌹</Text>
            </Pressable>
            <Pressable style={styles.bottomIconButton}>
              <Text style={styles.bottomIcon}>🎁</Text>
            </Pressable>
            <Pressable style={styles.bottomIconButton}>
              <Ionicons name="heart" size={20} color="#FFFFFF" />
            </Pressable>
          </View>
          <View style={styles.giftTray}>
            {['Rose', 'TikTok', 'Galaxy', 'Lion', 'Drama Queen'].map((giftName) => (
              <View key={giftName} style={styles.giftChip}>
                <Text style={styles.giftChipText}>{giftName}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.heartsLayer} pointerEvents="none">
          {engine.heartBursts.flatMap((burst) =>
            Array.from({ length: Math.min(8, Math.max(2, Math.round(burst.count / 40))) }, (_, index) => (
              <FloatingHeart key={`${burst.id}-${index}`} delay={index} x={index * 4 - 12} size={18 + (index % 3) * 4} />
            )),
          )}
        </View>

        <GiftOverlay gift={giftVisible ? engine.latestGift : null} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000000' },
  safeArea: { flex: 1 },
  loadingScreen: { flex: 1, backgroundColor: '#000000' },
  permissionScreen: {
    flex: 1,
    backgroundColor: '#050608',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  permissionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 18,
  },
  permissionButton: {
    borderRadius: 18,
    backgroundColor: '#FF375F',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  topLeftCluster: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    flexWrap: 'wrap',
    flex: 1,
  },
  topRightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 10,
  },
  liveCapsule: {
    minHeight: 28,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: '#FF284F',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  liveCapsuleText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  metricPill: {
    minHeight: 28,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.42)',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  coinPill: {
    minHeight: 28,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 196, 71, 0.2)',
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  coinText: {
    color: '#FFE082',
    fontSize: 12,
    fontWeight: '800',
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 140,
  },
  leftColumn: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingRight: 10,
  },
  noticeWrap: {
    marginBottom: 12,
    gap: 8,
  },
  noticePill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  noticeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  hiddenCommentsPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.42)',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  hiddenCommentsText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  commentColumn: {
    justifyContent: 'flex-end',
  },
  rightColumn: {
    width: 78,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  hostChip: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  hostAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 2,
    borderColor: '#FF375F',
  },
  hostName: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  hostSub: {
    color: 'rgba(255,255,255,0.58)',
    fontSize: 9,
    textAlign: 'center',
  },
  followButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF375F',
    marginTop: 2,
  },
  sideButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.36)',
  },
  sideMetric: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 8,
  },
  panicButton: {
    marginTop: 6,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 55, 95, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 55, 95, 0.54)',
  },
  panicButtonActive: {
    backgroundColor: '#FF375F',
  },
  panicText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  bottomBarWrap: {
    position: 'absolute',
    left: 12,
    right: 90,
    bottom: 18,
    gap: 10,
  },
  bottomBar: {
    minHeight: 54,
    borderRadius: 24,
    backgroundColor: 'rgba(18,18,22,0.58)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  commentInputFake: {
    flex: 1,
    minHeight: 38,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  placeholder: {
    color: 'rgba(255,255,255,0.54)',
    fontSize: 14,
    fontWeight: '500',
  },
  bottomIconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomIcon: {
    fontSize: 18,
  },
  giftTray: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  giftChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: 'rgba(0,0,0,0.32)',
  },
  giftChipText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  heartsLayer: {
    position: 'absolute',
    right: 92,
    bottom: 96,
    width: 80,
    height: 240,
  },
});
