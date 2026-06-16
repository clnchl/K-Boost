import { GrammaticalType, ParticleType, PolitenessLevelType, TenseType } from '@prisma/client';
export type CategoryJson = {
    id: string;
    name: string;
};
export type WordJson = {
    id: string;
    korean: string;
    romanisation: string;
    translation: string;
    categoryId: string;
    grammaticalType: GrammaticalType;
    topikLevel?: number;
    audioUrl?: string;
};
export type WordDetailJson = {
    id: string;
    korean: string;
    romanisation: string;
    translation: string;
    exampleSentence: string;
};
export type ParticleJson = {
    id: string;
    korean: string;
    romanisation: string;
    type: ParticleType;
    description: string;
    exampleSentence: string;
};
export type WordParticleJson = {
    wordId: string;
    particleId: string;
};
export type WordConjugationJson = {
    id: string;
    wordId: string;
    tense: TenseType;
    politeness: PolitenessLevelType;
    korean: string;
    romanisation: string;
    translation: string;
};
export type HangulExerciseJson = {
    id: string;
    title: string;
    modeDescription: string;
    prompt: string;
    correctChoice: string;
    choices: string[];
};
