import { PrismaClient } from '@prisma/client';

import {
  assertForeignKeys,
  assertNoDuplicateIds,
  assertNoDuplicatePairs,
  assertNoDuplicateTriples,
  assertParticleForeignKeys,
  loadJson,
} from './load-json';
import type {
  CategoryJson,
  ParticleJson,
  WordConjugationJson,
  WordDetailJson,
  WordJson,
  WordParticleJson,
} from './types';

const THEORY_DATA = 'src/theory/data';

export async function seedTheory(prisma: PrismaClient): Promise<void> {
  const categories = await loadJson<CategoryJson[]>(
    `${THEORY_DATA}/categories.json`,
  );
  const words = await loadJson<WordJson[]>(`${THEORY_DATA}/words.json`);
  const wordDetails = await loadJson<WordDetailJson[]>(
    `${THEORY_DATA}/word_details.json`,
  );
  const particles = await loadJson<ParticleJson[]>(
    `${THEORY_DATA}/particles.json`,
  );
  const wordParticles = await loadJson<WordParticleJson[]>(
    `${THEORY_DATA}/word_particles.json`,
  );
  const wordConjugations = await loadJson<WordConjugationJson[]>(
    `${THEORY_DATA}/word_conjugations.json`,
  );

  assertNoDuplicateIds(categories, 'categories.json');
  assertNoDuplicateIds(words, 'words.json');
  assertNoDuplicateIds(wordDetails, 'word_details.json');
  assertNoDuplicateIds(particles, 'particles.json');
  assertNoDuplicateIds(wordConjugations, 'word_conjugations.json');
  assertNoDuplicatePairs(wordParticles, 'word_particles.json');
  assertNoDuplicateTriples(wordConjugations, 'word_conjugations.json');

  if (!categories.length || !words.length || !wordDetails.length) {
    throw new Error('Core theory seed data not found or empty.');
  }

  const wordIds = new Set(words.map((word) => word.id));
  const particleIds = new Set(particles.map((particle) => particle.id));

  assertForeignKeys(
    wordDetails.map((detail) => ({ wordId: detail.id })),
    wordIds,
    'word_details.json',
  );
  assertForeignKeys(wordParticles, wordIds, 'word_particles.json');
  assertForeignKeys(wordConjugations, wordIds, 'word_conjugations.json');
  assertParticleForeignKeys(wordParticles, particleIds, 'word_particles.json');

  console.log('Theory seed counts:', {
    categories: categories.length,
    words: words.length,
    wordDetails: wordDetails.length,
    particles: particles.length,
    wordParticles: wordParticles.length,
    wordConjugations: wordConjugations.length,
  });

  for (const category of categories) {
    await prisma.category.upsert({
      where: { id: category.id },
      update: { name: category.name },
      create: { id: category.id, name: category.name },
    });
  }

  for (const word of words) {
    await prisma.word.upsert({
      where: { id: word.id },
      update: {
        korean: word.korean,
        romanisation: word.romanisation,
        translation: word.translation,
        categoryId: word.categoryId,
        grammaticalType: word.grammaticalType,
        topikLevel: word.topikLevel ?? null,
        audioUrl: word.audioUrl ?? null,
      },
      create: {
        id: word.id,
        korean: word.korean,
        romanisation: word.romanisation,
        translation: word.translation,
        categoryId: word.categoryId,
        grammaticalType: word.grammaticalType,
        topikLevel: word.topikLevel ?? null,
        audioUrl: word.audioUrl ?? null,
      },
    });
  }

  for (const detail of wordDetails) {
    await prisma.wordDetail.upsert({
      where: { wordId: detail.id },
      update: {
        korean: detail.korean,
        romanisation: detail.romanisation,
        translation: detail.translation,
        exampleSentence: detail.exampleSentence,
      },
      create: {
        id: detail.id,
        wordId: detail.id,
        korean: detail.korean,
        romanisation: detail.romanisation,
        translation: detail.translation,
        exampleSentence: detail.exampleSentence,
      },
    });
  }

  for (const particle of particles) {
    await prisma.particle.upsert({
      where: { id: particle.id },
      update: {
        korean: particle.korean,
        romanisation: particle.romanisation,
        type: particle.type,
        description: particle.description,
        exampleSentence: particle.exampleSentence,
      },
      create: {
        id: particle.id,
        korean: particle.korean,
        romanisation: particle.romanisation,
        type: particle.type,
        description: particle.description,
        exampleSentence: particle.exampleSentence,
      },
    });
  }

  for (const link of wordParticles) {
    await prisma.wordParticle.upsert({
      where: {
        wordId_particleId: {
          wordId: link.wordId,
          particleId: link.particleId,
        },
      },
      update: {},
      create: {
        wordId: link.wordId,
        particleId: link.particleId,
      },
    });
  }

  for (const conjugation of wordConjugations) {
    await prisma.wordConjugation.upsert({
      where: { id: conjugation.id },
      update: {
        wordId: conjugation.wordId,
        tense: conjugation.tense,
        politeness: conjugation.politeness,
        korean: conjugation.korean,
        romanisation: conjugation.romanisation,
        translation: conjugation.translation,
      },
      create: {
        id: conjugation.id,
        wordId: conjugation.wordId,
        tense: conjugation.tense,
        politeness: conjugation.politeness,
        korean: conjugation.korean,
        romanisation: conjugation.romanisation,
        translation: conjugation.translation,
      },
    });
  }
}
