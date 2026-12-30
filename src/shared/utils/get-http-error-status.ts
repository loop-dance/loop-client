import { HTTPError } from 'ky';

export const getHttpErrorStatus = (error: unknown) => {
  if (!(error instanceof HTTPError)) {
    return null;
  }

  return error.response.status;
};
