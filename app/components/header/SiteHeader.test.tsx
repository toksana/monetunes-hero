import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { HEADER } from '~/content/home';

import { SiteHeader } from './SiteHeader';

const MAIN_ID = 'main';

const renderHeader = () => render(<SiteHeader content={HEADER} mainId={MAIN_ID} />);

const ALL_MENU_LINKS = [
  ...HEADER.links,
  ...HEADER.useCases.links,
  ...HEADER.trailingLinks,
  HEADER.calculator,
  HEADER.signIn,
  HEADER.signUp,
];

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

describe('SiteHeader mobile menu', () => {
  it('opens a labelled dialog that contains every header link', async () => {
    // Arrange
    renderHeader();

    // Act
    await userEvent.click(screen.getByRole('button', { name: HEADER.mobileMenu.open }));

    // Assert
    const dialog = screen.getByRole('dialog', { name: HEADER.mobileMenu.title });
    ALL_MENU_LINKS.forEach((link) => {
      const matches = within(dialog).getAllByRole('link', { name: link.label });
      expect(matches.map((a) => a.getAttribute('href'))).toContain(link.href);
    });
  });

  it('locks page scroll while open and releases it on close', async () => {
    // Arrange
    renderHeader();
    const trigger = screen.getByRole('button', { name: HEADER.mobileMenu.open });

    // Act
    await userEvent.click(trigger);
    const lockWhileOpen = document.body.getAttribute('data-scroll-locked');
    await userEvent.keyboard('{Escape}');

    // Assert
    expect(lockWhileOpen).not.toBeNull();
    expect(document.body).not.toHaveAttribute('data-scroll-locked');
  });

  it('closes on Escape and returns focus to the menu button', async () => {
    // Arrange
    renderHeader();
    const trigger = screen.getByRole('button', { name: HEADER.mobileMenu.open });
    await userEvent.click(trigger);

    // Act
    await userEvent.keyboard('{Escape}');

    // Assert
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it('closes from its own close button', async () => {
    // Arrange
    renderHeader();
    await userEvent.click(screen.getByRole('button', { name: HEADER.mobileMenu.open }));

    // Act
    await userEvent.click(screen.getByRole('button', { name: HEADER.mobileMenu.close }));

    // Assert
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
