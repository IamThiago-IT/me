import { beforeEach, describe, expect, it, vi } from 'vitest';

import { userEvent } from 'vitest/browser';

import { CommandDialogDemo } from '@/components/CommandDialogDemo';

import { renderWithI18n } from '../utils/render';

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
  setTheme: vi.fn(),
  resolvedTheme: 'dark' as string | undefined,
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mocks.push }),
}));

vi.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme: mocks.resolvedTheme, setTheme: mocks.setTheme }),
}));

async function openCommandDialog() {
  await userEvent.keyboard('{Control>}j{/Control}');
}

describe('CommandDialogDemo', () => {
  beforeEach(() => {
    mocks.push.mockReset();
    mocks.setTheme.mockReset();
    mocks.resolvedTheme = 'dark';
  });

  it('opens with Ctrl+J and closes with Ctrl+J again', async () => {
    const screen = await renderWithI18n(<CommandDialogDemo />);

    await openCommandDialog();
    await expect.element(screen.getByPlaceholder('Digite para buscar páginas...')).toBeVisible();

    await openCommandDialog();
    await expect
      .element(screen.getByPlaceholder('Digite para buscar páginas...'))
      .not.toBeInTheDocument();
  });

  it('navigates to the selected page and closes the dialog', async () => {
    const screen = await renderWithI18n(<CommandDialogDemo />);

    await openCommandDialog();
    await expect.element(screen.getByRole('option', { name: /Projetos/ })).toBeVisible();
    await screen.getByRole('option', { name: /Projetos/ }).click();

    expect(mocks.push).toHaveBeenCalledWith('/projetos');
    await expect
      .element(screen.getByPlaceholder('Digite para buscar páginas...'))
      .not.toBeInTheDocument();
  });

  it('toggles the theme based on the resolved theme', async () => {
    const screen = await renderWithI18n(<CommandDialogDemo />);

    await openCommandDialog();
    await screen.getByRole('option', { name: /Alternar Tema/ }).click();

    expect(mocks.setTheme).toHaveBeenCalledWith('light');
  });

  it('switches to dark when the resolved theme is light', async () => {
    mocks.resolvedTheme = 'light';

    const screen = await renderWithI18n(<CommandDialogDemo />);

    await openCommandDialog();
    await screen.getByRole('option', { name: /Alternar Tema/ }).click();

    expect(mocks.setTheme).toHaveBeenCalledWith('dark');
  });
});
