import ky from 'ky';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const REQUEST_TIMEOUT = 10_000;

if (!BASE_URL) {
  console.warn('🚨 .env.local에 NEXT_PUBLIC_API_BASE_URL을 적어 주세요!');
}

export const apiClient = ky.create({
  prefix: BASE_URL,
  timeout: REQUEST_TIMEOUT,
  retry: 0,
});
