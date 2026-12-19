import { beforeEach, describe, expect, it, vi } from 'vitest';

import Produtos from '@/app/produtos/page';

import { renderWithI18n } from '../utils/render';

const mocks = vi.hoisted(() => ({
  fetchProducts: vi.fn(),
}));

vi.mock('@/lib/db/actions', () => ({
  fetchProducts: mocks.fetchProducts,
}));

vi.mock('@/components/MetadataSetter', () => ({
  MetadataSetter: () => null,
}));

const product = {
  id: 1,
  name: 'nobori',
  description: 'Sistema para auxiliar o concurseiro em seus concursos públicos.',
  price: 'Assinatura',
  imageUrl: null,
  link: null,
  order: 0,
  createdAt: '2026-12-06T14:36:54.192Z',
};

describe('Produtos', () => {
  beforeEach(() => {
    mocks.fetchProducts.mockReset();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('renders the fetched product after loading', async () => {
    mocks.fetchProducts.mockResolvedValue([product]);

    const screen = await renderWithI18n(<Produtos />);

    await expect.element(screen.getByText('nobori').first()).toBeVisible();
    await expect.element(screen.getByText('Assinatura').first()).toBeVisible();
    expect(mocks.fetchProducts).toHaveBeenCalledTimes(1);
  });
});
