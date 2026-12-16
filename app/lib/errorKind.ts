import { isRouteErrorResponse } from 'react-router';

import type { ErrorKind } from '~/content/errors';

const NOT_FOUND = 404;

/** A 404 route response is "not found"; anything else thrown is unexpected. */
export const errorKind = (error: unknown): ErrorKind =>
  isRouteErrorResponse(error) && error.status === NOT_FOUND ? 'notFound' : 'unexpected';
