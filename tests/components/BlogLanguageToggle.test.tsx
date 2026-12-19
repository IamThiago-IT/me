import { beforeEach, describe, expect, it } from 'vitest';

import { render } from 'vitest-browser-react';

import { BlogLanguageToggle } from '@/components/BlogLanguageToggle';
import { BlogLanguageProvider, useBlogLanguage } from '@/lib/blog-language-context';

function LanguageProbe() {
  const { language } = useBlogLanguage();

  return <span data-testid="current-language">{language}</span>;
}

function renderToggle() {
  return render(
    <BlogLanguageProvider>
      <BlogLanguageToggle />
      <LanguageProbe />
    </BlogLanguageProvider>,
  );
}

describe('BlogLanguageToggle', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts in Portuguese and highlights the PT button', async () => {
    const screen = await renderToggle();

    await expect.element(screen.getByTestId('current-language')).toHaveTextContent('pt');
    expect(screen.getByRole('button', { name: 'PT' }).element().className).toContain('bg-primary');
    expect(screen.getByRole('button', { name: 'EN' }).element().className).not.toContain(
      'bg-primary',
    );
  });

  it('switches to English and persists the preference', async () => {
    const screen = await renderToggle();

    await screen.getByRole('button', { name: 'EN' }).click();

    await expect.element(screen.getByTestId('current-language')).toHaveTextContent('en');
    expect(localStorage.getItem('blog-language')).toBe('en');
    expect(screen.getByRole('button', { name: 'EN' }).element().className).toContain('bg-primary');
    expect(screen.getByRole('button', { name: 'PT' }).element().className).not.toContain(
      'bg-primary',
    );
  });

  it('switches back to Portuguese', async () => {
    const screen = await renderToggle();

    await screen.getByRole('button', { name: 'EN' }).click();
    await expect.element(screen.getByTestId('current-language')).toHaveTextContent('en');

    await screen.getByRole('button', { name: 'PT' }).click();

    await expect.element(screen.getByTestId('current-language')).toHaveTextContent('pt');
    expect(localStorage.getItem('blog-language')).toBe('pt');
  });
});
