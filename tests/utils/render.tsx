import type { ReactElement, ReactNode } from 'react';

import { render } from 'vitest-browser-react';

import { I18nProvider } from '@/lib/i18n';

type RenderOptions = Parameters<typeof render>[1];

export function renderWithI18n(ui: ReactElement, options: RenderOptions = {}) {
  return render(ui, {
    ...options,
    wrapper: ({ children }: { children: ReactNode }) => <I18nProvider>{children}</I18nProvider>,
  });
}
