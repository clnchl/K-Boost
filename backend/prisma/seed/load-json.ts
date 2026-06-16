import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const baseDir = resolve(__dirname, '../..');

export function getSeedBaseDir(): string {
  return baseDir;
}

export async function loadJson<T>(relativePath: string): Promise<T> {
  const absolutePath = resolve(baseDir, relativePath);
  const raw = await readFile(absolutePath, 'utf-8');
  return JSON.parse(raw) as T;
}

export function assertNoDuplicateIds<T extends { id: string }>(
  items: T[],
  label: string,
): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      throw new Error(`Duplicate id "${item.id}" in ${label}`);
    }
    seen.add(item.id);
  }
}

export function assertNoDuplicatePairs(
  items: Array<{ wordId: string; particleId: string }>,
  label: string,
): void {
  const seen = new Set<string>();
  for (const item of items) {
    const key = `${item.wordId}:${item.particleId}`;
    if (seen.has(key)) {
      throw new Error(`Duplicate pair "${key}" in ${label}`);
    }
    seen.add(key);
  }
}

export function assertNoDuplicateTriples(
  items: Array<{ wordId: string; tense: string; politeness: string }>,
  label: string,
): void {
  const seen = new Set<string>();
  for (const item of items) {
    const key = `${item.wordId}:${item.tense}:${item.politeness}`;
    if (seen.has(key)) {
      throw new Error(`Duplicate triple "${key}" in ${label}`);
    }
    seen.add(key);
  }
}

export function assertForeignKeys(
  items: Array<{ wordId: string }>,
  validWordIds: Set<string>,
  label: string,
): void {
  for (const item of items) {
    if (!validWordIds.has(item.wordId)) {
      throw new Error(`Unknown wordId "${item.wordId}" in ${label}`);
    }
  }
}

export function assertParticleForeignKeys(
  items: Array<{ particleId: string }>,
  validParticleIds: Set<string>,
  label: string,
): void {
  for (const item of items) {
    if (!validParticleIds.has(item.particleId)) {
      throw new Error(`Unknown particleId "${item.particleId}" in ${label}`);
    }
  }
}
