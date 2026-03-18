export type InteractionRate = 'low' | 'medium' | 'high' | 'viral';
export type StreamMood = 'chill' | 'hype' | 'gaming' | 'qa' | 'concert';
export type CommentLanguage = 'english' | 'arabic' | 'french' | 'mixed';
export type GiftFrequency = 'rare' | 'occasional' | 'frequent';
export type GiftSize = 'small' | 'medium' | 'large';

export type LiveConfig = {
  averageViewers: number;
  interactionRate: InteractionRate;
  streamMood: StreamMood;
  commentLanguage: CommentLanguage;
  giftFrequency: GiftFrequency;
  cameraFacing: 'front' | 'back';
};

export type LiveComment = {
  id: string;
  username: string;
  text: string;
  avatarColor: string;
  createdAt: number;
};

export type LiveGift = {
  id: string;
  username: string;
  name: string;
  size: GiftSize;
  coins: number;
  createdAt: number;
};

export type LiveNotice = {
  id: string;
  text: string;
  variant: 'join' | 'follow';
  createdAt: number;
};

export type HeartBurst = {
  id: string;
  count: number;
  createdAt: number;
};

export type TopGifter = {
  username: string;
  coins: number;
};

export type LiveSummary = {
  totalViewersReached: number;
  peakViewers: number;
  coinsEarned: number;
  totalLikes: number;
  totalComments: number;
  durationSeconds: number;
  topGifters: TopGifter[];
};
