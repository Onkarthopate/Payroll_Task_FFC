'use client';

import { CacheProvider } from '@emotion/react';
import createEmotionCache from './createEmotionCache';
import { ReactNode, useState } from 'react';

type Props = {
  children: ReactNode;
};

export default function EmotionCacheProvider({ children }: Props) {
  const [cache] = useState(() => createEmotionCache());
  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
