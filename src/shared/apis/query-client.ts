import { QueryClient } from '@tanstack/react-query';

import { getHttpErrorStatus } from '@/shared/utils/get-http-error-status';

const QUERY_STALE_TIME = 60 * 1000;
const MAX_RETRY_COUNT = 1;

const checkShouldRetry = (failureCount: number, error: Error) => {
  if (typeof window === 'undefined') return false;

  const status = getHttpErrorStatus(error);
  const isClientError = status !== null && status >= 400 && status < 500;

  return !isClientError && failureCount < MAX_RETRY_COUNT;
};

const createQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: QUERY_STALE_TIME,
        retry: checkShouldRetry,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: false,
      },
    },
  });
};

let browserQueryClient: QueryClient | undefined;

export const getQueryClient = () => {
  if (typeof window === 'undefined') {
    return createQueryClient();
  }

  if (!browserQueryClient) {
    browserQueryClient = createQueryClient();
  }

  return browserQueryClient;
};
