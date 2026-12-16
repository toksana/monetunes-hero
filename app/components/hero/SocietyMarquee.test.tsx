import { faker } from '@faker-js/faker';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { MarqueeLogo } from './marqueeSocieties';
import { SocietyMarquee } from './SocietyMarquee';

const buildLogo = (index: number): MarqueeLogo => ({
  slug: `${faker.string.alpha(6).toLowerCase()}-${String(index)}`,
  name: `${faker.company.name()} ${String(index)}`,
  src: faker.image.url(),
  width: faker.number.int({ min: 40, max: 320 }),
  height: faker.number.int({ min: 40, max: 320 }),
});

const renderMarquee = (count = faker.number.int({ min: 1, max: 12 })) => {
  const logos = Array.from({ length: count }, (_, index) => buildLogo(index));
  const label = faker.lorem.sentence();
  render(<SocietyMarquee content={{ label }} logos={logos} />);
  return { logos, label };
};

describe('SocietyMarquee', () => {
  it('is a region named by its visible label', () => {
    // Arrange & Act
    const { label } = renderMarquee();

    // Assert
    expect(screen.getByRole('region', { name: label })).toBeInTheDocument();
  });

  it('exposes each society once, in order, despite the duplicated track', () => {
    // Arrange & Act
    const { logos } = renderMarquee();

    // Assert
    const names = screen.getAllByRole('img').map((img) => img.getAttribute('alt'));
    expect(names).toEqual(logos.map((logo) => logo.name));
  });

  it('renders the loop copy hidden from assistive tech, with empty alts', () => {
    // Arrange & Act
    const { logos } = renderMarquee();

    // Assert
    const lists = screen.getAllByRole('list', { hidden: true });
    expect(lists).toHaveLength(2);
    const [visible, copy] = lists as [HTMLElement, HTMLElement];
    expect(visible).not.toHaveAttribute('aria-hidden');
    expect(copy).toHaveAttribute('aria-hidden', 'true');
    const copyImages = within(copy).getAllByRole('presentation', { hidden: true });
    expect(copyImages).toHaveLength(logos.length);
  });

  it('gives every image its intrinsic size so it reserves space before loading', () => {
    // Arrange & Act
    const { logos } = renderMarquee();

    // Assert
    const images = screen.getAllByRole('img');
    images.forEach((img, index) => {
      expect(img).toHaveAttribute('width', String(logos[index]?.width));
      expect(img).toHaveAttribute('height', String(logos[index]?.height));
    });
  });

  it('loads logos at low priority so React does not preload them in <head>', () => {
    // Arrange & Act
    renderMarquee();

    // Assert
    screen.getAllByRole('img').forEach((img) => {
      expect(img).toHaveAttribute('fetchpriority', 'low');
    });
  });
});
