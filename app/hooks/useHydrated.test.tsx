import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { useHydrated } from './useHydrated';

const Probe = () => <span>{useHydrated() ? 'client' : 'server'}</span>;

describe('useHydrated', () => {
  it('is false when rendered on the server', () => {
    // Arrange & Act
    const html = renderToString(<Probe />);

    // Assert
    expect(html).toContain('server');
  });

  it('is true after a client render', () => {
    // Arrange & Act
    render(<Probe />);

    // Assert
    expect(screen.getByText('client')).toBeInTheDocument();
  });
});
