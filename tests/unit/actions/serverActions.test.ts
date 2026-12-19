import { beforeEach, describe, expect, it, vi } from 'vitest';

import { addService } from '@/app/Actions/serverActions';

function createFormData(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    data.set(key, value);
  }
  return data;
}

describe('addService', () => {
  let consoleLog: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('parses and logs a valid service payload', async () => {
    await addService(
      createFormData({
        name: 'Consultoria',
        description: 'Ajuda com arquitetura frontend',
        price: 'R$ 300/h',
      }),
    );

    expect(consoleLog).toHaveBeenCalledWith('Criando serviço:', {
      name: 'Consultoria',
      description: 'Ajuda com arquitetura frontend',
      price: 'R$ 300/h',
    });
  });

  it('throws when a required field is empty', async () => {
    await expect(
      addService(createFormData({ name: '', description: 'Descrição', price: '100' })),
    ).rejects.toThrow();

    expect(consoleLog).not.toHaveBeenCalled();
  });

  it('throws when a field exceeds its maximum length', async () => {
    await expect(
      addService(
        createFormData({
          name: 'a'.repeat(201),
          description: 'Descrição',
          price: '100',
        }),
      ),
    ).rejects.toThrow();

    expect(consoleLog).not.toHaveBeenCalled();
  });
});
