import { useEffect, useMemo, useRef, useState } from 'react';

import { rateProfiles } from '@/constants/live';
import { useCommentFeed } from '@/hooks/use-comment-feed';
import { useGiftEngine } from '@/hooks/use-gift-engine';
import type { HeartBurst, LiveConfig, LiveNotice, LiveSummary } from '@/types/live';

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const joinedNames = ['jules', 'nina', 'omar', 'zoe', 'firas', 'dina', 'remy', 'ella', 'kai', 'hana'];

export function useInteractionEngine(config: LiveConfig, active = true) {
  const [viewerCount, setViewerCount] = useState(config.averageViewers);
  const [peakViewers, setPeakViewers] = useState(config.averageViewers);
  const [totalLikes, setTotalLikes] = useState(0);
  const [heartBursts, setHeartBursts] = useState<HeartBurst[]>([]);
  const [notices, setNotices] = useState<LiveNotice[]>([]);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [panicUntil, setPanicUntil] = useState<number | null>(null);
  const [totalViewersReached, setTotalViewersReached] = useState(config.averageViewers);
  const startRef = useRef(Date.now());

  const { comments, totalComments } = useCommentFeed(config, active);
  const { gifts, coinsEarned, topGifters } = useGiftEngine(config, active);
  const profile = rateProfiles[config.interactionRate];

  useEffect(() => {
    if (!active) {
      return;
    }

    const timer = setInterval(() => {
      setDurationSeconds(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, [active]);

  useEffect(() => {
    if (!active) {
      return;
    }

    const waveStarted = Date.now();
    const timer = setInterval(() => {
      const elapsed = (Date.now() - waveStarted) / 1000;
      const sine = Math.sin(elapsed / 5) * config.averageViewers * 0.08;
      const noise = (Math.random() * 2 - 1) * config.averageViewers * 0.05;
      const spike = Math.random() < 0.12 ? randomInt(150, 500) : 0;
      const dip = Math.random() < 0.15 ? -randomInt(50, 220) : 0;
      const panicBoost = panicUntil && panicUntil > Date.now() ? config.averageViewers * 9 : 0;
      const next = Math.max(12, Math.round(config.averageViewers + sine + noise + spike + dip + panicBoost));

      setViewerCount(next);
      setPeakViewers((current) => Math.max(current, next));
      setTotalViewersReached((current) => current + Math.max(0, Math.round((next - config.averageViewers) * 0.08)));
    }, 2400);

    return () => clearInterval(timer);
  }, [active, config.averageViewers, panicUntil]);

  useEffect(() => {
    if (!active) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;

    const schedule = () => {
      timeout = setTimeout(() => {
        const count = randomInt(profile.likesBurstCount[0], profile.likesBurstCount[1]);
        const burst = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          count,
          createdAt: Date.now(),
        };

        setHeartBursts((current) => [...current, burst].slice(-12));
        setTotalLikes((current) => current + count);
        schedule();
      }, randomInt(profile.likesBurstDelayRange[0], profile.likesBurstDelayRange[1]));
    };

    schedule();

    return () => clearTimeout(timeout);
  }, [active, profile.likesBurstCount, profile.likesBurstDelayRange]);

  useEffect(() => {
    if (!active) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;

    const schedule = () => {
      timeout = setTimeout(() => {
        const username = `${joinedNames[randomInt(0, joinedNames.length - 1)]}${randomInt(10, 999)}`;
        const isFollow = Math.random() < 0.28;
        const text = isFollow ? `${username} followed you ❤️` : `👤 ${username} joined`;
        const variant: LiveNotice['variant'] = isFollow ? 'follow' : 'join';

        setNotices((current) => [
          ...current,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            text,
            variant,
            createdAt: Date.now(),
          },
        ].slice(-8));
        schedule();
      }, randomInt(profile.joinDelayRange[0], profile.joinDelayRange[1]));
    };

    schedule();

    return () => clearTimeout(timeout);
  }, [active, profile.joinDelayRange]);

  useEffect(() => {
    if (!panicUntil) {
      return;
    }

    if (panicUntil <= Date.now()) {
      setPanicUntil(null);
      return;
    }

    const timeout = setTimeout(() => setPanicUntil(null), panicUntil - Date.now());
    return () => clearTimeout(timeout);
  }, [panicUntil]);

  const latestGift = gifts[0] ?? null;

  const summary: LiveSummary = useMemo(
    () => ({
      totalViewersReached,
      peakViewers,
      coinsEarned,
      totalLikes,
      totalComments,
      durationSeconds,
      topGifters,
    }),
    [coinsEarned, durationSeconds, peakViewers, topGifters, totalComments, totalLikes, totalViewersReached],
  );

  return {
    viewerCount,
    peakViewers,
    totalLikes,
    comments,
    notices,
    heartBursts,
    latestGift,
    coinsEarned,
    durationSeconds,
    panicActive: Boolean(panicUntil && panicUntil > Date.now()),
    topGifters,
    summary,
    triggerPanic: () => setPanicUntil(Date.now() + 10_000),
  };
}
