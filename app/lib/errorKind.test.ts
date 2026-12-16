import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { errorKind } from './errorKind';

/** The shape React Router throws for unmatched routes and thrown responses. */
const routeError = (status: number) => ({
  status,
  statusText: faker.lorem.words(2),
  internal: true,
  data: faker.lorem.sentence(),
});

describe('errorKind', () => {
  it('treats a 404 route response as not found', () => {
    // Arrange
    const error = routeError(404);

    // Act
    const kind = errorKind(error);

    // Assert
    expect(kind).toBe('notFound');
  });

  it('treats any other route response status as unexpected', () => {
    // Arrange
    const status = faker.helpers.arrayElement([400, 401, 403, 405, 500, 503]);

    // Act
    const kind = errorKind(routeError(status));

    // Assert
    expect(kind).toBe('unexpected');
  });

  it.each([
    ['an Error', new Error('boom')],
    ['a string', 'boom'],
    ['null', null],
    ['undefined', undefined],
    ['a plain object with status 404 but no route response shape', { status: 404 }],
  ])('treats %s as unexpected', (_, error) => {
    // Arrange & Act
    const kind = errorKind(error);

    // Assert
    expect(kind).toBe('unexpected');
  });
});
