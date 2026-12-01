import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import {
  extractCoveredRepos,
  fetchUserRepos,
  findMissingRepos,
  renderIssueBody,
  selectPortfolioRepos,
} from './check-projects.mjs';

const repo = (full_name, overrides = {}) => ({
  full_name,
  fork: false,
  archived: false,
  private: false,
  topics: ['portfolio'],
  description: `descripcion de ${full_name}`,
  ...overrides,
});

describe('selectPortfolioRepos', () => {
  it('keeps only public, non-fork, non-archived repos tagged with the portfolio topic', () => {
    const repos = [
      repo('dimetuuna/tagged'),
      repo('dimetuuna/portfolio'),
      repo('dimetuuna/fork', { fork: true }),
      repo('dimetuuna/archived', { archived: true }),
      repo('dimetuuna/hidden', { private: true }),
      repo('dimetuuna/untagged', { topics: ['react', 'typescript'] }),
      repo('dimetuuna/no-topics', { topics: undefined }),
    ];

    expect(selectPortfolioRepos(repos).map((item) => item.full_name)).toEqual(['dimetuuna/tagged']);
  });

  it('returns an empty list when nothing is tagged', () => {
    expect(selectPortfolioRepos([repo('dimetuuna/untagged', { topics: [] })])).toEqual([]);
  });
});

describe('extractCoveredRepos', () => {
  it('reads repoUrl values and ignores other github links', () => {
    const source = `
      liveUrl: 'https://github.com/other/nope',
      repoUrl: 'https://github.com/dimetuuna/rest-countries-api',
      repoUrl: 'https://github.com/Dimetuuna/Multi-Step-Form.git',
    `;

    expect([...extractCoveredRepos(source)].sort()).toEqual([
      'dimetuuna/multi-step-form',
      'dimetuuna/rest-countries-api',
    ]);
  });

  it('covers every project in the real content file', async () => {
    const source = await readFile(path.join(process.cwd(), 'content', 'projects.ts'), 'utf8');

    expect(extractCoveredRepos(source).size).toBe(6);
  });
});

describe('findMissingRepos', () => {
  it('reports tagged repos without a project entry, sorted by name', () => {
    const repos = [
      repo('dimetuuna/beta'),
      repo('dimetuuna/alpha'),
      repo('dimetuuna/covered'),
      repo('dimetuuna/untagged', { topics: [] }),
    ];

    const missing = findMissingRepos(repos, new Set(['dimetuuna/covered']));

    expect(missing.map((item) => item.full_name)).toEqual(['dimetuuna/alpha', 'dimetuuna/beta']);
  });

  it('matches covered repos case-insensitively', () => {
    const missing = findMissingRepos([repo('dimetuuna/Covered')], new Set(['dimetuuna/covered']));

    expect(missing).toEqual([]);
  });
});

describe('renderIssueBody', () => {
  it('lists every missing repo with a link and an unticked checkbox', () => {
    const body = renderIssueBody([repo('dimetuuna/alpha'), repo('dimetuuna/beta')]);

    expect(body).toContain('content/projects.ts');
    expect(body).toContain('https://github.com/dimetuuna/alpha');
    expect(body).toContain('https://github.com/dimetuuna/beta');
    expect(body.match(/^- \[ \]/gm)).toHaveLength(2);
  });

  it('returns an empty body when nothing is missing', () => {
    expect(renderIssueBody([])).toBe('');
  });
});

describe('fetchUserRepos', () => {
  it('paginates until a short page and authenticates with the token', async () => {
    const firstPage = Array.from({ length: 100 }, (_, index) => repo(`dimetuuna/r${index}`));
    const secondPage = [repo('dimetuuna/last')];
    const calls = [];

    const fetchImpl = vi.fn(async (url, init) => {
      calls.push({ url, init });
      const page = new URL(url).searchParams.get('page');
      return { ok: true, status: 200, json: async () => (page === '1' ? firstPage : secondPage) };
    });

    const repos = await fetchUserRepos({ owner: 'dimetuuna', token: 'secret', fetchImpl });

    expect(repos).toHaveLength(101);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(calls[0].url).toContain('/users/dimetuuna/repos');
    expect(calls[0].init.headers.Authorization).toBe('Bearer secret');
    expect(calls[0].init.headers.Accept).toContain('application/vnd.github');
  });

  it('throws a clear error when GitHub rejects the request', async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: false,
      status: 403,
      statusText: 'Forbidden',
      json: async () => ({}),
    }));

    await expect(fetchUserRepos({ fetchImpl })).rejects.toThrow(/403/);
  });
});
