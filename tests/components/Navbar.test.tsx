import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { page } from 'vitest/browser';

import { Navbar } from '@/components/Navbar';

import { renderWithI18n } from '../utils/render';

const mocks = vi.hoisted(() => ({
  pathname: '/',
}));

vi.mock('next/navigation', () => ({
  usePathname: () => mocks.pathname,
}));

describe('Navbar', () => {
  beforeEach(() => {
    mocks.pathname = '/';
  });

  afterEach(async () => {
    await page.viewport(1280, 720);
  });

  it('renders the main navigation links', async () => {
    const screen = await renderWithI18n(<Navbar />);

    await expect.element(screen.getByRole('link', { name: /Início/ }).first()).toBeVisible();

    for (const href of ['/', '/about', '/projetos', '/agendar', '/contratos', '/contato']) {
      expect(screen.container.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }
  });

  it('highlights the active route', async () => {
    mocks.pathname = '/projetos';

    const screen = await renderWithI18n(<Navbar />);

    await expect.element(screen.getByRole('link', { name: /Início/ }).first()).toBeVisible();

    const projectLinks = Array.from(screen.container.querySelectorAll('a[href="/projetos"]'));
    expect(projectLinks.length).toBeGreaterThan(0);
    expect(projectLinks.some((link) => link.className.includes('border-primary'))).toBe(true);

    const homeLinks = Array.from(screen.container.querySelectorAll('a[href="/"]'));
    expect(homeLinks.every((link) => !link.className.includes('border-primary'))).toBe(true);
  });

  it('opens and closes the mobile menu', async () => {
    await page.viewport(375, 667);

    const screen = await renderWithI18n(<Navbar />);

    const toggle = screen.getByRole('button', { name: 'Abrir menu principal' });
    await expect.element(toggle).toBeVisible();
    await expect.element(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    await expect
      .element(screen.getByRole('button', { name: 'Abrir menu principal' }))
      .toHaveAttribute('aria-expanded', 'true');

    const proposalLink = screen.getByRole('link', { name: /Enviar Proposta/ });
    await expect.element(proposalLink).toBeVisible();
    await proposalLink.click();

    await expect
      .element(screen.getByRole('button', { name: 'Abrir menu principal' }))
      .toHaveAttribute('aria-expanded', 'false');
  });
});
