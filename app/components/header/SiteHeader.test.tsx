import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { HEADER } from '~/content/home';

import { SiteHeader } from './SiteHeader';

const MAIN_ID = 'main';

const renderHeader = () => render(<SiteHeader content={HEADER} mainId={MAIN_ID} />);

describe('SiteHeader', () => {
  it('starts with a skip link that targets the main landmark', () => {
    // Arrange & Act
    renderHeader();

    // Assert
    expect(screen.getByRole('link', { name: HEADER.skipToContent })).toHaveAttribute(
      'href',
      `#${MAIN_ID}`,
    );
  });

  it('links the logo to the homepage with an accessible name', () => {
    // Arrange & Act
    renderHeader();

    // Assert
    expect(screen.getByRole('link', { name: HEADER.homeLabel })).toHaveAttribute('href', '/');
  });

  it('opens the Use Cases menu with every use case link', async () => {
    // Arrange
    renderHeader();
    const trigger = screen.getByRole('button', { name: HEADER.useCases.label });

    // Act
    await userEvent.click(trigger);

    // Assert
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    HEADER.useCases.links.forEach((link) => {
      expect(screen.getByRole('link', { name: link.label })).toHaveAttribute('href', link.href);
    });
  });
});
