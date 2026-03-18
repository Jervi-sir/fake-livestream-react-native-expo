import { useEffect, useMemo, useRef, useState } from 'react';

import { languageComments, moodComments, rateProfiles, viewerPalette } from '@/constants/live';
import type { LiveComment, LiveConfig } from '@/types/live';

const usernames = [
  'alex',
  'mia',
  'samir',
  'clara',
  'ilya',
  'zara',
  'kay',
  'nora',
  'leo',
  'amal',
  'sofia',
  'ryu',
  'mehdi',
  'yasmine',
  'noah',
  'lina',
  'enzo',
  'ayla',
  'jade',
  'omar',
];

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

function buildCommentPool(config: LiveConfig) {
  const moodPool = moodComments[config.streamMood];

  if (config.commentLanguage === 'mixed') {
    return [...moodPool, ...languageComments.english, ...languageComments.arabic, ...languageComments.french];
  }

  const languagePool = languageComments[config.commentLanguage] ?? [];
  return [...moodPool, ...languagePool];
}

function createUsername() {
  const base = pick(usernames);
  return `${base}${randomInt(10, 9999)}`;
}

export function useCommentFeed(config: LiveConfig, active: boolean) {
  const [comments, setComments] = useState<LiveComment[]>([]);
  const commentCountRef = useRef(0);

  const pool = useMemo(() => buildCommentPool(config), [config]);

  useEffect(() => {
    if (!active) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    const profile = rateProfiles[config.interactionRate];

    const schedule = () => {
      const delay = randomInt(profile.commentDelayRange[0], profile.commentDelayRange[1]);

      timeout = setTimeout(() => {
        const batchCount = randomInt(profile.commentsPerBatch[0], profile.commentsPerBatch[1]);
        const createdAt = Date.now();
        commentCountRef.current += batchCount;

        const batch = Array.from({ length: batchCount }, (_, index) => ({
          id: `${createdAt}-${index}-${Math.random().toString(36).slice(2, 8)}`,
          username: createUsername(),
          text: pick(pool),
          avatarColor: pick(viewerPalette),
          createdAt,
        }));

        setComments((current) => [...current, ...batch].slice(-50));
        schedule();
      }, delay);
    };

    schedule();

    return () => clearTimeout(timeout);
  }, [active, config.interactionRate, pool]);

  return {
    comments,
    totalComments: commentCountRef.current,
  };
}
