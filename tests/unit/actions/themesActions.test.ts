import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  set: vi.fn(),
  delete: vi.fn(),
}));

vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({
    set: mocks.set,
    delete: mocks.delete,
  })),
}));

import { setThemePreference } from '@/lib/themes/actions';
import { THEME_COOKIE_NAME } from '@/lib/themes/constants';

describe('setThemePreference', () => {
  beforeEach(() => {
    mocks.set.mockReset();
    mocks.delete.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('stores the selected theme in a cookie', async () => {
    await setThemePreference('dark');

    expect(mocks.set).toHaveBeenCalledWith(THEME_COOKIE_NAME, 'dark', {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
      secure: false,
    });
    expect(mocks.delete).not.toHaveBeenCalled();
  });

  it('marks the cookie as secure in production', async () => {
    vi.stubEnv('NODE_ENV', 'production');

    await setThemePreference('light');

    expect(mocks.set).toHaveBeenCalledWith(
      THEME_COOKIE_NAME,
      'light',
      expect.objectContaining({ secure: true }),
    );
  });

  it('removes the cookie when the theme is null', async () => {
    await setThemePreference(null);

    expect(mocks.delete).toHaveBeenCalledWith(THEME_COOKIE_NAME);
    expect(mocks.set).not.toHaveBeenCalled();
  });

  it('removes the cookie when the theme is "auto"', async () => {
    await setThemePreference('auto');

    expect(mocks.delete).toHaveBeenCalledWith(THEME_COOKIE_NAME);
    expect(mocks.set).not.toHaveBeenCalled();
  });
});
