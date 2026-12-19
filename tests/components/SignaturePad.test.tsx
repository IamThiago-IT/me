import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SignaturePad } from '@/components/SignaturePad';

import { renderWithI18n } from '../utils/render';

const mocks = vi.hoisted(() => ({
  clear: vi.fn(),
  toDataURL: vi.fn(() => 'data:image/png;base64,c2lnbmF0dXJl'),
}));

vi.mock('react-signature-canvas', async () => {
  const React = await import('react');

  const SignatureCanvasMock = React.forwardRef(function SignatureCanvasMock(
    _props: Record<string, unknown>,
    ref,
  ) {
    React.useImperativeHandle(ref, () => ({
      clear: mocks.clear,
      toDataURL: mocks.toDataURL,
    }));

    return React.createElement('canvas', { 'data-testid': 'signature-canvas' });
  });

  return { default: SignatureCanvasMock };
});

describe('SignaturePad', () => {
  beforeEach(() => {
    mocks.clear.mockReset();
    mocks.toDataURL.mockClear();
  });

  it('does not render a preview before saving', async () => {
    const screen = await renderWithI18n(<SignaturePad />);

    await expect.element(screen.getByTestId('signature-canvas')).toBeVisible();
    expect(screen.container.querySelector('img[alt="Assinatura"]')).toBeNull();
  });

  it('saves the drawn signature and shows a preview', async () => {
    const screen = await renderWithI18n(<SignaturePad />);

    await screen.getByRole('button', { name: 'Salvar Assinatura' }).click();

    expect(mocks.toDataURL).toHaveBeenCalledTimes(1);

    const preview = screen.getByRole('img', { name: 'Assinatura' });
    await expect.element(preview).toBeVisible();
    await expect.element(preview).toHaveAttribute('src', 'data:image/png;base64,c2lnbmF0dXJl');
    await expect.element(screen.getByText('Assinatura salva:')).toBeVisible();
  });

  it('clears the canvas and hides the preview', async () => {
    const screen = await renderWithI18n(<SignaturePad />);

    await screen.getByRole('button', { name: 'Salvar Assinatura' }).click();
    await expect.element(screen.getByRole('img', { name: 'Assinatura' })).toBeVisible();

    await screen.getByRole('button', { name: 'Limpar' }).click();

    expect(mocks.clear).toHaveBeenCalledTimes(1);
    await expect.element(screen.getByRole('img', { name: 'Assinatura' })).not.toBeInTheDocument();
    await expect.element(screen.getByText('Assinatura salva:')).not.toBeInTheDocument();
  });
});
