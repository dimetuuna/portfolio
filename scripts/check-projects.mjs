#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_OWNER = 'dimetuuna';
export const PORTFOLIO_TOPIC = 'portfolio';
/** El propio repo del portfolio nunca necesita ficha. */
export const SELF_REPO = 'portfolio';

const API_ROOT = 'https://api.github.com';
const ISSUE_TITLE = 'Repos de GitHub sin ficha en el portfolio';

// `import.meta.url` no siempre es una URL file (por ejemplo bajo vitest), asi que
// la resolucion del root se hace en tiempo de ejecucion, nunca al importar el modulo.
function repoRoot() {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
}

function isMainModule() {
  try {
    return path.resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url);
  } catch {
    return false;
  }
}

/**
 * Segun el diseno aprobado: solo repos publicos, no-fork, no-archivados y con el
 * topic `portfolio` exigen ficha. Es un opt-in: si no lleva el topic, se ignora.
 */
export function selectPortfolioRepos(repos) {
  return repos.filter(
    (repo) =>
      repo &&
      !repo.fork &&
      !repo.archived &&
      !repo.private &&
      repoName(repo) !== SELF_REPO &&
      Array.isArray(repo.topics) &&
      repo.topics.includes(PORTFOLIO_TOPIC),
  );
}

function repoName(repo) {
  return String(repo.full_name ?? '').split('/').pop().toLowerCase();
}

/**
 * Lee content/projects.ts como texto y devuelve los `owner/repo` ya cubiertos.
 * No importa el TypeScript a proposito: el script corre en Node pelado.
 */
export function extractCoveredRepos(source) {
  const covered = new Set();

  for (const match of source.matchAll(/repoUrl:\s*'([^']+)'/g)) {
    const fullName = parseRepoFullName(match[1]);
    if (fullName) covered.add(fullName);
  }

  return covered;
}

export function parseRepoFullName(url) {
  const match = /^https?:\/\/github\.com\/([^/\s]+)\/([^/\s#?]+)/i.exec(url.trim());
  if (!match) return null;
  const owner = match[1].toLowerCase();
  const name = match[2].replace(/\.git$/i, '').toLowerCase();
  return `${owner}/${name}`;
}

export function findMissingRepos(repos, covered) {
  return selectPortfolioRepos(repos)
    .filter((repo) => !covered.has(repo.full_name.toLowerCase()))
    .sort((a, b) => a.full_name.localeCompare(b.full_name));
}

export function renderIssueBody(missing) {
  if (missing.length === 0) return '';

  return [
    'Estos repos de GitHub llevan el topic `portfolio` pero no tienen ficha en `content/projects.ts`:',
    '',
    ...missing.map(
      (repo) =>
        `- [ ] [${repo.full_name}](https://github.com/${repo.full_name})${repo.description ? ` — ${repo.description}` : ''}`,
    ),
    '',
    'Para anadir uno: crea la entrada en `content/projects.ts` (slug, textos en/es, portada en `public/images/work/` y `repoUrl`) y haz push.',
    'Cuando todos tengan ficha, este issue se cierra solo en la siguiente ejecucion.',
  ].join('\n');
}

export function issueTitle() {
  return ISSUE_TITLE;
}

export async function fetchUserRepos({ owner = DEFAULT_OWNER, token, fetchImpl = fetch } = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-project-sync',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const repos = [];

  for (let page = 1; page <= 10; page += 1) {
    const url = `${API_ROOT}/users/${owner}/repos?type=owner&per_page=100&page=${page}`;
    const response = await fetchImpl(url, { headers });

    if (!response.ok) {
      throw new Error(
        `GitHub API respondio ${response.status}${response.statusText ? ` ${response.statusText}` : ''} al listar repos de ${owner}`,
      );
    }

    const batch = await response.json();
    if (!Array.isArray(batch)) {
      throw new Error('GitHub API devolvio una respuesta inesperada (no es un array de repos)');
    }

    repos.push(...batch);
    if (batch.length < 100) break;
  }

  return repos;
}

function readFlag(args, flag) {
  const index = args.indexOf(flag);
  return index === -1 ? null : (args[index + 1] ?? null);
}

async function main() {
  const args = process.argv.slice(2);
  const owner = process.env.GITHUB_REPOSITORY_OWNER || DEFAULT_OWNER;
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || undefined;
  const bodyFile = readFlag(args, '--body-file');

  const source = await readFile(path.join(repoRoot(), 'content', 'projects.ts'), 'utf8');
  const covered = extractCoveredRepos(source);
  const repos = await fetchUserRepos({ owner, token });
  const tagged = selectPortfolioRepos(repos);
  const missing = findMissingRepos(repos, covered);

  console.log(`Repos de ${owner} con topic "${PORTFOLIO_TOPIC}": ${tagged.length}`);
  console.log(`Con ficha en content/projects.ts: ${tagged.length - missing.length}`);

  if (missing.length === 0) {
    console.log('Todo cubierto.');
    return;
  }

  console.log(`Faltan ${missing.length}:`);
  for (const repo of missing) console.log(`- ${repo.full_name}`);

  if (bodyFile) {
    await writeFile(bodyFile, `${renderIssueBody(missing)}\n`, 'utf8');
    console.log(`Cuerpo del issue escrito en ${bodyFile}`);
  }

  process.exitCode = 1;
}

if (isMainModule()) {
  main().catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 2;
  });
}
