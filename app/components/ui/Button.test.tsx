import { faker } from '@faker-js/faker';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Button, ButtonLink } from './Button';

describe('Button', () => {
  it('defaults to type="button" so it never submits a form by accident', async () => {
    // Arrange
    const onSubmit = vi.fn();
    const label = faker.lorem.words(2);
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <Button>{label}</Button>
      </form>,
    );

    // Act
    await userEvent.click(screen.getByRole('button', { name: label }));

    // Assert
    expect(screen.getByRole('button', { name: label })).toHaveAttribute('type', 'button');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits when type="submit" is passed', async () => {
    // Arrange
    const onSubmit = vi.fn();
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <Button type="submit">Send</Button>
      </form>,
    );

    // Act
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));

    // Assert
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when disabled', async () => {
    // Arrange
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Book a demo
      </Button>,
    );

    // Act
    await userEvent.click(screen.getByRole('button', { name: 'Book a demo' }));

    // Assert
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('ButtonLink', () => {
  it('renders an anchor with its href and button styling', () => {
    // Arrange
    const href = `/${faker.lorem.slug()}`;

    // Act
    render(
      <ButtonLink href={href} variant="outline">
        Sign up
      </ButtonLink>,
    );

    // Assert
    const link = screen.getByRole('link', { name: 'Sign up' });
    expect(link).toHaveAttribute('href', href);
    expect(link).toHaveClass('inline-flex', 'border');
  });
});
