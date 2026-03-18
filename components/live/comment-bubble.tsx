import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';

import type { LiveComment } from '@/types/live';

export function CommentBubble({ comment }: { comment: LiveComment }) {
  return (
    <Animated.View
      entering={FadeInDown.duration(220)}
      exiting={FadeOutUp.duration(350)}
      style={styles.container}>
      <View style={[styles.avatar, { backgroundColor: comment.avatarColor }]} />
      <View style={styles.textWrap}>
        <Text numberOfLines={1} style={styles.username}>
          {comment.username}
        </Text>
        <Text style={styles.comment}>{comment.text}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(12, 12, 18, 0.6)',
    marginBottom: 8,
    maxWidth: '92%',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  textWrap: {
    flexShrink: 1,
  },
  username: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  comment: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
