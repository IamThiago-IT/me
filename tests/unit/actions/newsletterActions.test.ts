import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  sendEmail: vi.fn(),
}));

vi.mock('@/app/Actions/emailActions', () => ({
  sendEmail: mocks.sendEmail,
}));

vi.mock('next/headers', () => ({
  headers: vi.fn(async () => new Headers()),
}));

import { subscribeNewsletter } from '@/app/Actions/newsletterActions';

function createFormData(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    data.set(key, value);
  }
  return data;
}

const validFields = { email: 'user@example.com', privacyConsent: 'true' };

describe('subscribeNewsletter', () => {
  beforeEach(() => {
    mocks.sendEmail.mockReset();
    mocks.sendEmail.mockResolvedValue({ success: true });
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('sends a confirmation email for a valid address', async () => {
    await subscribeNewsletter(createFormData(validFields));

    expect(mocks.sendEmail).toHaveBeenCalledTimes(1);
    expect(mocks.sendEmail).toHaveBeenCalledWith(
      'user@example.com',
      'Confirmação de Inscrição',
      'Obrigado por se inscrever na nossa newsletter!',
    );
  });

  it('ignores extra fields in the form data', async () => {
    await subscribeNewsletter(
      createFormData({ ...validFields, name: 'Thiago', role: 'admin' }),
    );

    expect(mocks.sendEmail).toHaveBeenCalledWith(
      'user@example.com',
      'Confirmação de Inscrição',
      'Obrigado por se inscrever na nossa newsletter!',
    );
  });

  it('throws and does not send an email when the address is invalid', async () => {
    await expect(
      subscribeNewsletter(createFormData({ ...validFields, email: 'not-an-email' })),
    ).rejects.toThrow();

    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it('throws when the email field is missing', async () => {
    await expect(subscribeNewsletter(createFormData({ privacyConsent: 'true' }))).rejects.toThrow();

    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it('throws when privacy consent is missing', async () => {
    await expect(
      subscribeNewsletter(createFormData({ email: 'user@example.com' })),
    ).rejects.toThrow();

    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });
});
