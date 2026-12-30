'use client';

import { useEffect, useState } from 'react';

const isMocking = process.env.NEXT_PUBLIC_API_MOCKING === 'enabled';

let startPromise: Promise<void> | undefined;

const startWorker = async () => {
  if (typeof window === 'undefined') return;

  try {
    const { worker } = await import('@/shared/mocks/browser');
    await worker.start({ onUnhandledFrame: 'bypass' });
  } catch (error) {
    console.error('[MSW] 모킹을 시작하지 못해 실제 API로 요청합니다.', error);
  }
};

interface MSWProviderProps {
  children: React.ReactNode;
}

const MSWProvider = ({ children }: MSWProviderProps) => {
  const [isReady, setIsReady] = useState(!isMocking);

  useEffect(() => {
    if (!isMocking) return;

    startPromise ??= startWorker();
    startPromise.then(() => setIsReady(true));
  }, []);

  return isReady ? children : null;
};

export default MSWProvider;
