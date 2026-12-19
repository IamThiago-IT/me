import { beforeEach, describe, expect, it, vi } from 'vitest';

import TimelineSection from '@/components/TimelineSection';

import { renderWithI18n } from '../utils/render';

const mocks = vi.hoisted(() => ({
  fetchTimelineEntries: vi.fn(),
}));

vi.mock('@/lib/db/actions', () => ({
  fetchTimelineEntries: mocks.fetchTimelineEntries,
}));

const entries = [
  {
    id: 1,
    type: 'experience',
    title: 'Engenheiro de Software',
    company: 'Acme',
    companyUrl: 'https://acme.example',
    period: '2020 - 2024',
    description: 'Desenvolvimento de aplicações web.',
    skills: ['TypeScript', 'React'],
    projects: [
      {
        id: 1,
        name: 'Projeto Alpha',
        description: 'Plataforma interna',
        link: 'https://acme.example/alpha',
        timelineEntryId: 1,
        createdAt: new Date('2024-01-01'),
      },
    ],
    order: 1,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 2,
    type: 'education',
    title: 'Ciência da Computação',
    company: 'Universidade X',
    companyUrl: 'https://university.example',
    period: '2015 - 2019',
    description: 'Bacharelado.',
    skills: ['Algoritmos'],
    projects: [],
    order: 2,
    createdAt: new Date('2019-01-01'),
  },
];

function headingTexts(container: HTMLElement) {
  return Array.from(container.querySelectorAll('h3'), (heading) => heading.textContent ?? '');
}

describe('TimelineSection', () => {
  beforeEach(() => {
    mocks.fetchTimelineEntries.mockReset();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('shows a loading state while entries are being fetched', async () => {
    mocks.fetchTimelineEntries.mockReturnValue(new Promise(() => {}));

    const screen = await renderWithI18n(<TimelineSection />);

    await expect.element(screen.getByText('Linha do Tempo').first()).toBeVisible();
    expect(screen.container.querySelector('[role="status"]')).not.toBeNull();
    expect(screen.container.querySelector('.animate-pulse')).not.toBeNull();
    expect(screen.container.querySelectorAll('h3')).toHaveLength(0);
  });

  it('renders the fetched entries after loading', async () => {
    mocks.fetchTimelineEntries.mockResolvedValue(entries);

    const screen = await renderWithI18n(<TimelineSection />);

    // Each entry is rendered twice (desktop + mobile), so query the container
    // directly instead of relying on single-element locators.
    await expect.poll(() => headingTexts(screen.container)).toEqual([
      'Engenheiro de Software',
      'Ciência da Computação',
      'Engenheiro de Software',
      'Ciência da Computação',
    ]);
    await expect.poll(() => screen.container.textContent ?? '').toContain('Acme');
    await expect.poll(() => screen.container.textContent ?? '').toContain('Projeto Alpha');
    await expect.poll(() => screen.container.textContent ?? '').toContain('TypeScript');

    expect(mocks.fetchTimelineEntries).toHaveBeenCalledTimes(1);
  });

  it('filters entries by type', async () => {
    mocks.fetchTimelineEntries.mockResolvedValue(entries);

    const screen = await renderWithI18n(<TimelineSection />);
    await expect.poll(() => headingTexts(screen.container)).toContain('Engenheiro de Software');

    await screen.getByRole('button', { name: 'Escolaridade' }).click();

    await expect.poll(() => headingTexts(screen.container)).toEqual([
      'Ciência da Computação',
      'Ciência da Computação',
    ]);

    await screen.getByRole('button', { name: 'Trabalho' }).click();

    await expect.poll(() => headingTexts(screen.container)).toEqual([
      'Engenheiro de Software',
      'Engenheiro de Software',
    ]);

    await screen.getByRole('button', { name: 'Todos' }).click();

    await expect.poll(() => headingTexts(screen.container)).toEqual([
      'Engenheiro de Software',
      'Ciência da Computação',
      'Engenheiro de Software',
      'Ciência da Computação',
    ]);
  });

  it('reverses the chronological order when toggled', async () => {
    mocks.fetchTimelineEntries.mockResolvedValue(entries);

    const screen = await renderWithI18n(<TimelineSection />);

    await expect.poll(() => headingTexts(screen.container)[0]).toBe('Engenheiro de Software');

    await screen.getByRole('button', { name: /Mais Antigos/ }).click();

    await expect.element(screen.getByRole('button', { name: /Mais Recentes/ })).toBeVisible();
    await expect.poll(() => headingTexts(screen.container)[0]).toBe('Ciência da Computação');
  });
});
