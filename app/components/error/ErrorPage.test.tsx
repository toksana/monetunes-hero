import { faker } from '@faker-js/faker';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ErrorPageCopy } from '~/content/errors';

import { ErrorPage } from './ErrorPage';

const buildCopy = (): ErrorPageCopy => ({
  title: faker.lorem.words(3),
  heading: faker.lorem.sentence(),
  body: faker.lorem.sentence(),
  cta: faker.lorem.words(3),
});

const renderPage = () => {
  const copy = buildCopy();
  const siteName = faker.company.name();
  const homeLabel = faker.lorem.words(2);
  render(<ErrorPage copy={copy} siteName={siteName} homeLabel={homeLabel} />);
  return { copy, siteName, homeLabel };
};

describe('ErrorPage', () => {
  it('shows the heading and explanation', () => {
    // Arrange & Act
    const { copy } = renderPage();

    // Assert
    expect(screen.getByRole('heading', { level: 1, name: copy.heading })).toBeInTheDocument();
    expect(screen.getByText(copy.body)).toBeInTheDocument();
  });

  it('links back to the homepage from the call to action and the logo', () => {
    // Arrange & Act
    const { copy, homeLabel } = renderPage();

    // Assert
    expect(screen.getByRole('link', { name: copy.cta })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: homeLabel })).toHaveAttribute('href', '/');
  });

  it('sets a branded title and keeps the page out of search results', () => {
    // Arrange & Act
    const { copy, siteName } = renderPage();

    // Assert
    expect(document.title).toBe(`${copy.title} | ${siteName}`);
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex',
    );
  });
});
