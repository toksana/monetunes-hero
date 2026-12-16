import { faker } from '@faker-js/faker';
import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { useScrolled } from './useScrolled';

const scrollTo = (y: number) => {
  act(() => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
    window.dispatchEvent(new Event('scroll'));
  });
};

describe('useScrolled', () => {
  afterEach(() => {
    scrollTo(0);
  });

  it('is false at the top of the page', () => {
    // Arrange & Act
    const { result } = renderHook(() => useScrolled());

    // Assert
    expect(result.current).toBe(false);
  });

  it('is true only past the threshold, for any threshold', () => {
    Array.from({ length: 20 }).forEach(() => {
      // Arrange
      const threshold = faker.number.int({ min: 0, max: 500 });
      const { result, unmount } = renderHook(() => useScrolled(threshold));

      // Act & Assert
      scrollTo(threshold);
      expect(result.current).toBe(false);

      scrollTo(threshold + 1);
      expect(result.current).toBe(true);

      unmount();
    });
  });

  it('goes back to false when scrolled back to the top', () => {
    // Arrange
    const { result } = renderHook(() => useScrolled(8));
    scrollTo(200);

    // Act
    scrollTo(0);

    // Assert
    expect(result.current).toBe(false);
  });
});
