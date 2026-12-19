import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  revalidatePath: vi.fn(),
}));

vi.mock('next/cache', () => ({
  revalidatePath: mocks.revalidatePath,
}));

import { createContract, finalizeContract } from '@/app/contratos/actions';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const input = {
  projectName: 'Novo site',
  value: 15000,
  description: 'Redesign completo do site institucional',
};

describe('createContract', () => {
  beforeEach(() => {
    mocks.revalidatePath.mockReset();
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('creates a pending contract with a generated number', async () => {
    const contract = await createContract(input);

    expect(contract).toMatchObject({
      projectName: input.projectName,
      value: input.value,
      description: input.description,
      status: 'pending',
      signedDate: null,
    });
    expect(contract.id).toMatch(UUID_PATTERN);
    expect(contract.contractNumber).toMatch(
      new RegExp(`^CTR-${new Date().getFullYear()}-[0-9A-F]{8}$`),
    );
    expect(mocks.revalidatePath).toHaveBeenCalledWith('/contratos');
  });

  it('generates a different contract number for each contract', async () => {
    const first = await createContract(input);
    const second = await createContract(input);

    expect(first.contractNumber).not.toBe(second.contractNumber);
  });
});

describe('finalizeContract', () => {
  beforeEach(() => {
    mocks.revalidatePath.mockReset();
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('creates a completed contract with an ISO signed date', async () => {
    const contract = await finalizeContract(input);

    expect(contract).toMatchObject({
      projectName: input.projectName,
      value: input.value,
      description: input.description,
      status: 'completed',
    });
    expect(contract.id).toMatch(UUID_PATTERN);
    expect(contract.signedDate).toEqual(expect.any(String));
    expect(new Date(contract.signedDate as string).toISOString()).toBe(contract.signedDate);
    expect(mocks.revalidatePath).toHaveBeenCalledWith('/contratos');
  });
});
