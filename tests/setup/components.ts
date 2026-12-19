import { afterEach } from 'vitest';

// Keep browser-language detection deterministic across machines and CI.
Object.defineProperty(navigator, 'language', {
  configurable: true,
  value: 'pt-BR',
});
Object.defineProperty(navigator, 'languages', {
  configurable: true,
  value: ['pt-BR'],
});

afterEach(() => {
  localStorage.clear();
  document.documentElement.lang = 'pt-BR';
});
