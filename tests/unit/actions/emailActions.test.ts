import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  send: vi.fn(),
}));

vi.mock('@/lib/resend', () => ({
  resend: {
    emails: {
      send: mocks.send,
    },
  },
}));

vi.mock('next/headers', () => ({
  headers: vi.fn(async () => new Headers({ 'x-forwarded-for': '127.0.0.1' })),
}));

vi.mock('@/lib/security/rate-limit', () => ({
  checkRateLimit: vi.fn(() => ({ ok: true, remaining: 4, resetAt: Date.now() + 60000 })),
  getClientIpFromHeaders: vi.fn(() => '127.0.0.1'),
  assertHuman: vi.fn(),
}));

vi.mock('@/lib/security/audit', () => ({
  logAuditEvent: vi.fn(),
}));

import { sendEmail, sendProposalEmail } from '@/app/Actions/emailActions';

const CONTACT_EMAIL = 'thiagodossantos315@gmail.com';

describe('sendEmail', () => {
  beforeEach(() => {
    mocks.send.mockReset();
  });

  it('returns the email id when Resend succeeds', async () => {
    mocks.send.mockResolvedValue({ data: { id: 'email_123' }, error: null });

    const result = await sendEmail('user@example.com', 'Assunto', 'Corpo');

    expect(result).toEqual({ success: true, id: 'email_123' });
    expect(mocks.send).toHaveBeenCalledWith({
      from: 'Portfólio <onboarding@resend.dev>',
      to: ['user@example.com'],
      subject: 'Assunto',
      html: '<p>Corpo</p>',
    });
  });

  it('escapes HTML from the body before rendering it', async () => {
    mocks.send.mockResolvedValue({ data: { id: 'email_123' }, error: null });

    await sendEmail('user@example.com', 'Assunto', '<script>alert("x")</script>');

    expect(mocks.send).toHaveBeenCalledWith(
      expect.objectContaining({
        html: '<p>&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;</p>',
      }),
    );
  });

  it('returns a failure result when Resend returns an error', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.send.mockResolvedValue({ data: null, error: { message: 'boom' } });

    const result = await sendEmail('user@example.com', 'Assunto', 'Corpo');

    expect(result).toEqual({ success: false, error: 'Falha ao enviar o email.' });
    expect(consoleError).toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it('returns an internal error result when Resend throws', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.send.mockRejectedValue(new Error('network down'));

    const result = await sendEmail('user@example.com', 'Assunto', 'Corpo');

    expect(result).toEqual({ success: false, error: 'Erro interno.' });
    expect(consoleError).toHaveBeenCalled();
    consoleError.mockRestore();
  });
});

describe('sendProposalEmail', () => {
  beforeEach(() => {
    mocks.send.mockReset();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('sends a formatted proposal email and returns the id', async () => {
    mocks.send.mockResolvedValue({ data: { id: 'proposal_123' }, error: null });

    const result = await sendProposalEmail({
      name: 'Thiago Santos',
      email: 'thiago@example.com',
      subject: 'Projeto <novo>',
      message: 'Olá & bem-vindo',
      projectType: 'Website',
      budget: 'R$ 5.000',
      privacyConsent: true,
    });

    expect(result).toEqual({ success: true, id: 'proposal_123' });

    const payload = mocks.send.mock.calls[0]?.[0];
    expect(payload).toMatchObject({
      from: 'Portfólio <onboarding@resend.dev>',
      to: [CONTACT_EMAIL],
      replyTo: 'thiago@example.com',
      subject: '[Proposta] Projeto &lt;novo&gt;',
    });
    expect(payload.html).toContain('Thiago Santos');
    expect(payload.html).toContain('Olá &amp; bem-vindo');
    expect(payload.html).toContain('Tipo de Projeto');
    expect(payload.html).toContain('Website');
    expect(payload.html).toContain('Orçamento');
    expect(payload.html).toContain('R$ 5.000');
    expect(payload.html).not.toContain('<novo>');
  });

  it('omits optional rows when projectType and budget are not provided', async () => {
    mocks.send.mockResolvedValue({ data: { id: 'proposal_123' }, error: null });

    await sendProposalEmail({
      name: 'Thiago Santos',
      email: 'thiago@example.com',
      subject: 'Projeto novo',
      message: 'Mensagem',
      privacyConsent: true,
    });

    const payload = mocks.send.mock.calls[0]?.[0];
    expect(payload.html).not.toContain('Tipo de Projeto:');
    expect(payload.html).not.toContain('Orçamento:');
  });

  it.each([
    [{ name: '', email: 'user@example.com', subject: 'S', message: 'M', privacyConsent: true }, 'Nome é obrigatório'],
    [{ name: 'N', email: 'not-an-email', subject: 'S', message: 'M', privacyConsent: true }, 'Email inválido'],
    [{ name: 'N', email: 'user@example.com', subject: '', message: 'M', privacyConsent: true }, 'Assunto é obrigatório'],
    [{ name: 'N', email: 'user@example.com', subject: 'S', message: '', privacyConsent: true }, 'Mensagem é obrigatória'],
  ])('rejects invalid input %#', async (input, expectedError) => {
    const result = await sendProposalEmail(input as Parameters<typeof sendProposalEmail>[0]);

    expect(result).toEqual({ success: false, error: expectedError });
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it('rejects values above the maximum length', async () => {
    const result = await sendProposalEmail({
      name: 'a'.repeat(201),
      email: 'user@example.com',
      subject: 'Assunto',
      message: 'Mensagem',
      privacyConsent: true,
    });

    expect(result.success).toBe(false);
    expect(result.error).toEqual(expect.any(String));
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it('returns a failure result when Resend returns an error', async () => {
    mocks.send.mockResolvedValue({ data: null, error: { message: 'boom' } });

    const result = await sendProposalEmail({
      name: 'Thiago',
      email: 'thiago@example.com',
      subject: 'Assunto',
      message: 'Mensagem',
      privacyConsent: true,
    });

    expect(result).toEqual({
      success: false,
      error: 'Falha ao enviar o email. Tente novamente.',
    });
  });

  it('returns an internal error result when Resend throws', async () => {
    mocks.send.mockRejectedValue(new Error('network down'));

    const result = await sendProposalEmail({
      name: 'Thiago',
      email: 'thiago@example.com',
      subject: 'Assunto',
      message: 'Mensagem',
      privacyConsent: true,
    });

    expect(result).toEqual({
      success: false,
      error: 'Erro interno. Tente novamente mais tarde.',
    });
  });
});



