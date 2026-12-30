export const register = async () => {
  if (
    process.env.NEXT_RUNTIME === 'nodejs' &&
    process.env.NEXT_PUBLIC_API_MOCKING === 'enabled'
  ) {
    const { server } = await import('@/shared/mocks/server');
    server.listen({ onUnhandledFrame: 'bypass' });
  }
};
