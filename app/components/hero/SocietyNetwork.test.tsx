import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HERO } from '~/content/home';

import { NETWORK_SOCIETIES } from './societies';
import { SocietyNetwork } from './SocietyNetwork';

describe('SocietyNetwork', () => {
  it('is a single labelled image for assistive tech', () => {
    // Arrange & Act
    render(<SocietyNetwork content={HERO.network} />);

    // Assert
    expect(screen.getByRole('img', { name: HERO.network.label })).toBeInTheDocument();
  });

  it('draws one node, one rail and one pulse per society, plus the hub', () => {
    // Arrange
    const { container } = render(<SocietyNetwork content={HERO.network} />);
    const logos = NETWORK_SOCIETIES.filter((society) => society.logo);

    // Act
    const images = container.querySelectorAll('image');
    const rails = container.querySelectorAll('g[stroke^="url("] > path');
    const pulses = container.querySelectorAll('g[aria-hidden="true"] path');
    const nodes = container.querySelectorAll('circle');

    // Assert
    expect(nodes).toHaveLength(NETWORK_SOCIETIES.length);
    expect(rails).toHaveLength(NETWORK_SOCIETIES.length);
    expect(pulses).toHaveLength(NETWORK_SOCIETIES.length);
    expect(images).toHaveLength(logos.length + 1);
    expect(container).toHaveTextContent(HERO.network.moreSocieties);
  });

  it('names every society shown in the accessible label', () => {
    // Arrange
    const named = NETWORK_SOCIETIES.filter((society) => society.logo).map((s) => s.name);

    // Act
    const label = HERO.network.label;

    // Assert
    named.forEach((name) => {
      expect(label).toContain(name);
    });
  });
});
