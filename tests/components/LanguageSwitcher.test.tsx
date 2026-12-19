import { beforeEach, describe, expect, it } from 'vitest';

import { LanguageSwitcher } from '@/components/LanguageSwitcher';

import { renderWithI18n } from '../utils/render';

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the current locale and keeps the popover closed', async () => {
    const screen = await renderWithI18n(<LanguageSwitcher />);

    const trigger = screen.getByRole('combobox', { name: 'Selecionar idioma' });

    await expect.element(trigger).toBeVisible();
    await expect.element(trigger).toMatchTextContent(/Português/);
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the popover and lists all available languages', async () => {
    const screen = await renderWithI18n(<LanguageSwitcher />);

    await screen.getByRole('combobox', { name: 'Selecionar idioma' }).click();

    await expect
      .element(screen.getByRole('combobox', { name: 'Selecionar idioma' }))
      .toHaveAttribute('aria-expanded', 'true');
    await expect.element(screen.getByPlaceholder('Pesquisar idioma...')).toBeVisible();

    for (const name of [/Português/, /English/, /Español/, /日本語/, /Français/, /Русский/]) {
      await expect.element(screen.getByRole('option', { name })).toBeVisible();
    }
  });

  it('filters languages by alias search', async () => {
    const screen = await renderWithI18n(<LanguageSwitcher />);

    await screen.getByRole('combobox', { name: 'Selecionar idioma' }).click();
    await screen.getByPlaceholder('Pesquisar idioma...').fill('japon');

    await expect.element(screen.getByRole('option', { name: /日本語/ })).toBeVisible();
    // cmdk removes non-matching options from the DOM while filtering.
    expect(screen.container.querySelector('[cmdk-item][data-value^="en "]')).toBeNull();
    expect(screen.container.querySelector('[cmdk-item][data-value^="pt-BR "]')).toBeNull();
  });

  it('selects a language, persists it and updates the document language', async () => {
    const screen = await renderWithI18n(<LanguageSwitcher />);

    await screen.getByRole('combobox', { name: 'Selecionar idioma' }).click();
    await screen.getByRole('option', { name: /English/ }).click();

    await expect
      .element(screen.getByRole('combobox', { name: 'Selecionar idioma' }))
      .toMatchTextContent(/English/);
    expect(localStorage.getItem('app-locale')).toBe('en');
    expect(document.documentElement.lang).toBe('en');

    await screen.getByRole('combobox', { name: 'Selecionar idioma' }).click();
    await screen.getByRole('option', { name: /日本語/ }).click();

    await expect
      .element(screen.getByRole('combobox', { name: 'Selecionar idioma' }))
      .toMatchTextContent(/日本語/);
    expect(localStorage.getItem('app-locale')).toBe('ja');
    expect(document.documentElement.lang).toBe('ja');
  });
});
