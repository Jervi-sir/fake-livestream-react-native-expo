import type {
  CommentLanguage,
  GiftFrequency,
  GiftSize,
  InteractionRate,
  LiveConfig,
  StreamMood,
} from '@/types/live';

type GiftDefinition = {
  name: string;
  size: GiftSize;
  coins: number;
  weight: number;
};

export const defaultLiveConfig: LiveConfig = {
  averageViewers: 3200,
  interactionRate: 'medium',
  streamMood: 'hype',
  commentLanguage: 'english',
  giftFrequency: 'occasional',
  cameraFacing: 'front',
};

export const interactionLabels: Record<InteractionRate, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  viral: 'Viral',
};

export const moodLabels: Record<StreamMood, string> = {
  chill: 'Chill',
  hype: 'Hype',
  gaming: 'Gaming',
  qa: 'Q&A',
  concert: 'Concert / Dance',
};

export const languageLabels: Record<CommentLanguage, string> = {
  english: 'English',
  arabic: 'Arabic',
  french: 'French',
  mixed: 'Mixed',
};

export const giftFrequencyLabels: Record<GiftFrequency, string> = {
  rare: 'Rare',
  occasional: 'Occasional',
  frequent: 'Frequent',
};

export const moodComments: Record<StreamMood, string[]> = {
  hype: [
    'LETS GOOO 🔥',
    'W streamer',
    'first comment 👀',
    'omg hi!!',
    "you're insane 💯",
    'clip that!!!',
    'bro went off 😭',
    'nah that was crazy',
    'keep cooking',
    'we made it to the fyp',
  ],
  chill: [
    'hey :)',
    'vibing rn',
    'good stream',
    'love this',
    'hello from France 🇫🇷',
    'just discovered you',
    'this is calming',
    'such a cozy live',
    'late night vibes',
    'staying for a while',
  ],
  qa: [
    "what's your age?",
    'where are you from?',
    'do you collab?',
    'can you follow me?',
    'how long have you been doing this?',
    'what camera do you use?',
    'are you live every day?',
    'can you answer me?',
    'what is your setup?',
    'what time do you usually stream?',
  ],
  gaming: [
    'gg',
    'that was clean 😤',
    'trash game lol',
    'what rank?',
    'use the other build',
    'bro is locked in',
    'controller or keyboard?',
    'clutch that',
    'teammates sold 😭',
    'queue one more',
  ],
  concert: [
    'the energyyyy',
    'dance break!!',
    'we need an encore',
    'vocals on point',
    'the gifts are flying',
    'this beat is insane',
    'emoji spam 🎉🎉🎉',
    'crowd going wild',
    'turn it up!!',
    'you own this stage',
  ],
};

export const languageComments: Record<Exclude<CommentLanguage, 'mixed'>, string[]> = {
  english: [
    'you are glowing',
    'this live is elite',
    'hello from NYC',
    'no way this is fake good',
    'waiting all day for this',
  ],
  arabic: ['ماشاء الله', 'احسنت', 'من العراق 🇮🇶', 'اشتركت', 'استمر يا بطل', 'فخم والله'],
  french: ['trop bien', 'depuis la France', 'abonne ✅', 'incroyable', 'salut de Paris', 'on adore'],
};

export const giftCatalog: GiftDefinition[] = [
  { name: 'Rose', size: 'small', coins: 1, weight: 32 },
  { name: 'TikTok', size: 'small', coins: 5, weight: 18 },
  { name: 'Panda', size: 'small', coins: 10, weight: 10 },
  { name: 'Perfume', size: 'medium', coins: 20, weight: 12 },
  { name: 'Drama Queen', size: 'medium', coins: 500, weight: 9 },
  { name: 'Galaxy', size: 'large', coins: 1000, weight: 6 },
  { name: 'Lion', size: 'large', coins: 29999, weight: 3 },
  { name: 'Universe', size: 'large', coins: 34999, weight: 1 },
];

export const viewerPalette = ['#FF5F7A', '#6AC7FF', '#FFD166', '#4ADE80', '#C084FC', '#F97316'];

export const rateProfiles: Record<
  InteractionRate,
  {
    commentDelayRange: [number, number];
    commentsPerBatch: [number, number];
    likesBurstDelayRange: [number, number];
    likesBurstCount: [number, number];
    joinDelayRange: [number, number];
  }
> = {
  low: {
    commentDelayRange: [4000, 8000],
    commentsPerBatch: [1, 1],
    likesBurstDelayRange: [3000, 5000],
    likesBurstCount: [5, 18],
    joinDelayRange: [6000, 9000],
  },
  medium: {
    commentDelayRange: [2000, 4000],
    commentsPerBatch: [1, 2],
    likesBurstDelayRange: [2500, 4500],
    likesBurstCount: [20, 60],
    joinDelayRange: [4000, 6500],
  },
  high: {
    commentDelayRange: [250, 750],
    commentsPerBatch: [3, 5],
    likesBurstDelayRange: [2000, 3500],
    likesBurstCount: [80, 180],
    joinDelayRange: [2500, 4000],
  },
  viral: {
    commentDelayRange: [120, 260],
    commentsPerBatch: [8, 15],
    likesBurstDelayRange: [1500, 2800],
    likesBurstCount: [180, 380],
    joinDelayRange: [1500, 3200],
  },
};

export const giftFrequencyMultiplier: Record<GiftFrequency, number> = {
  rare: 0.55,
  occasional: 1,
  frequent: 1.7,
};

export const giftSizeWeights: Record<GiftSize, number> = {
  small: 0.6,
  medium: 0.3,
  large: 0.1,
};
