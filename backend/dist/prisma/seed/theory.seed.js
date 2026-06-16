"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedTheory = seedTheory;
const load_json_1 = require("./load-json");
const THEORY_DATA = 'src/theory/data';
async function seedTheory(prisma) {
    const categories = await (0, load_json_1.loadJson)(`${THEORY_DATA}/categories.json`);
    const words = await (0, load_json_1.loadJson)(`${THEORY_DATA}/words.json`);
    const wordDetails = await (0, load_json_1.loadJson)(`${THEORY_DATA}/word_details.json`);
    const particles = await (0, load_json_1.loadJson)(`${THEORY_DATA}/particles.json`);
    const wordParticles = await (0, load_json_1.loadJson)(`${THEORY_DATA}/word_particles.json`);
    const wordConjugations = await (0, load_json_1.loadJson)(`${THEORY_DATA}/word_conjugations.json`);
    (0, load_json_1.assertNoDuplicateIds)(categories, 'categories.json');
    (0, load_json_1.assertNoDuplicateIds)(words, 'words.json');
    (0, load_json_1.assertNoDuplicateIds)(wordDetails, 'word_details.json');
    (0, load_json_1.assertNoDuplicateIds)(particles, 'particles.json');
    (0, load_json_1.assertNoDuplicateIds)(wordConjugations, 'word_conjugations.json');
    (0, load_json_1.assertNoDuplicatePairs)(wordParticles, 'word_particles.json');
    (0, load_json_1.assertNoDuplicateTriples)(wordConjugations, 'word_conjugations.json');
    if (!categories.length || !words.length || !wordDetails.length) {
        throw new Error('Core theory seed data not found or empty.');
    }
    const wordIds = new Set(words.map((word) => word.id));
    const particleIds = new Set(particles.map((particle) => particle.id));
    (0, load_json_1.assertForeignKeys)(wordDetails.map((detail) => ({ wordId: detail.id })), wordIds, 'word_details.json');
    (0, load_json_1.assertForeignKeys)(wordParticles, wordIds, 'word_particles.json');
    (0, load_json_1.assertForeignKeys)(wordConjugations, wordIds, 'word_conjugations.json');
    (0, load_json_1.assertParticleForeignKeys)(wordParticles, particleIds, 'word_particles.json');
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
//# sourceMappingURL=theory.seed.js.map