import { useEffect, useMemo, useRef, useState } from 'react';

import { giftCatalog, giftFrequencyMultiplier } from '@/constants/live';
import type { LiveConfig, LiveGift } from '@/types/live';

const gifterNames = [
  'Alex',
  'Maya',
  'Rico',
  'Layla',
  'Nova',
  'Ethan',
  'Amina',
  'Noemie',
  'Kira',
  'Tariq',
];

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

function weightedGift() {
  const totalWeight = giftCatalog.reduce((sum, gift) => sum + gift.weight, 0);
  let cursor = Math.random() * totalWeight;

  for (const gift of giftCatalog) {
    cursor -= gift.weight;
    if (cursor <= 0) {
      return gift;
    }
  }

  return giftCatalog[0];
}

export function useGiftEngine(config: LiveConfig, active: boolean) {
  const [gifts, setGifts] = useState<LiveGift[]>([]);
  const totalCoinsRef = useRef(0);
  const topGiftersRef = useRef<Record<string, number>>({});

  const cadence = useMemo(() => {
    const multiplier = giftFrequencyMultiplier[config.giftFrequency];
    const baseMin = Math.max(2000, Math.round(8500 / multiplier));
    const baseMax = Math.max(4000, Math.round(15000 / multiplier));
    return [baseMin, baseMax] as const;
  }, [config.giftFrequency]);

  useEffect(() => {
    if (!active) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;

    const schedule = () => {
      timeout = setTimeout(() => {
        const shouldSendGift = Math.random() < 0.82;

        if (shouldSendGift) {
          const definition = weightedGift();
          const username = pick(gifterNames);
          const gift: LiveGift = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            username,
            name: definition.name,
            size: definition.size,
            coins: definition.coins,
            createdAt: Date.now(),
          };

          totalCoinsRef.current += gift.coins;
          topGiftersRef.current[username] = (topGiftersRef.current[username] ?? 0) + gift.coins;
          setGifts((current) => [gift, ...current].slice(0, 8));
        }

        schedule();
      }, randomInt(cadence[0], cadence[1]));
    };

    schedule();

    return () => clearTimeout(timeout);
  }, [active, cadence]);

  return {
    gifts,
    coinsEarned: totalCoinsRef.current,
    topGifters: Object.entries(topGiftersRef.current)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([username, coins]) => ({ username, coins })),
  };
}
