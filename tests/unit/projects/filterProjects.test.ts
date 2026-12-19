import { describe, expect, it } from 'vitest';

import type { Project } from '@/components/projects/types';
import { filterProjects } from '@/lib/projects';

const projects: Project[] = [
  {
    id: 1,
    name: 'Alpha',
    description: 'Editor para documentação',
    url: 'https://example.com/alpha',
    stars: 10,
    language: 'TypeScript',
  },
  {
    id: 2,
    name: 'Beta',
    description: 'Painel financeiro',
    url: 'https://example.com/beta',
    stars: 30,
    language: 'Python',
  },
  {
    id: 3,
    name: 'Gamma',
    description: null,
    url: 'https://example.com/gamma',
    stars: 20,
    language: 'TypeScript',
  },
];

describe('filterProjects', () => {
  it('filters by name or description case-insensitively', () => {
    expect(filterProjects(projects, 'alpha', 'stars', 'all').map((project) => project.id)).toEqual([1]);
    expect(filterProjects(projects, 'FINANCEIRO', 'stars', 'all').map((project) => project.id)).toEqual([2]);
  });

  it('filters by exact language', () => {
    expect(filterProjects(projects, '', 'stars', 'TypeScript').map((project) => project.id)).toEqual([3, 1]);
  });

  it('sorts by name without mutating the input', () => {
    const original = [...projects];
    const result = filterProjects(projects, '', 'name', 'all');

    expect(result.map((project) => project.name)).toEqual(['Alpha', 'Beta', 'Gamma']);
    expect(projects).toEqual(original);
  });

  it('sorts stars descending and keeps the existing updated option behavior', () => {
    expect(filterProjects(projects, '', 'stars', 'all').map((project) => project.id)).toEqual([2, 3, 1]);
    expect(filterProjects(projects, '', 'updated', 'all').map((project) => project.id)).toEqual([2, 3, 1]);
  });

  it('combines search, language filter, and sorting', () => {
    const result = filterProjects(projects, 'a', 'name', 'TypeScript');
    expect(result.map((project) => project.name)).toEqual(['Alpha', 'Gamma']);
  });
});
