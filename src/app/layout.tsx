import type { Metadata } from 'next';

import QueryProvider from '@/app/query-provider';

import '@/shared/styles/globals.css';

export const metadata: Metadata = {
  title: 'LOOP',
  description:
    '좋아하는 곡과 안무로 나에게 맞는 수업을 찾아주는 댄스 클래스 탐색 서비스',
};

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html lang="ko">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
};

export default RootLayout;
