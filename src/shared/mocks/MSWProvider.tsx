'use client';

import { useEffect, useState } from 'react';

const isMocking = process.env.NEXT_PUBLIC_API_MOCKING === 'enabled';

let startPromise: Promise<void> | undefined;

const startWorker = async () => {
  if (typeof window === 'undefined') return;

  const { worker } = await import('@/shared/mocks/browser');
  await worker.start({ onUnhandledFrame: 'bypass' });
};

export const MSWProvider = ({ children }: { children: React.ReactNode }) => {
  const [ready, setReady] = useState(!isMocking);

  useEffect(() => {
    if (!isMocking) return;

    startPromise ??= startWorker();
    startPromise.then(() => setReady(true));
  }, []);

  return ready ? children : null;
};