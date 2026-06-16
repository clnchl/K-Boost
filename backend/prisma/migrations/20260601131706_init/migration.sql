-- CreateEnum
CREATE TYPE "ParticleType" AS ENUM ('topic', 'subject', 'object', 'possessive', 'location', 'location_action', 'direction_means', 'indirect_object', 'from_person', 'conjunction_formal', 'conjunction_informal', 'additive', 'restrictive', 'starting_point', 'endpoint', 'comparison', 'similarity', 'distributive_time', 'restrictive_negative', 'indirect_object_honorific', 'subject_honorific', 'alternative', 'vocative', 'inclusive_negative', 'inclusive_final', 'indifference', 'distributive', 'direction', 'conjunction', 'other');

-- CreateEnum
CREATE TYPE "TenseType" AS ENUM ('present', 'past', 'future');

-- CreateEnum
CREATE TYPE "PolitenessLevelType" AS ENUM ('casual', 'polite', 'formal');

-- CreateEnum
CREATE TYPE "GrammaticalType" AS ENUM ('noun', 'verb', 'adjective', 'adverb', 'pronoun', 'particle', 'expression', 'interrogative');

-- CreateTable
CREATE TABLE "categories" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "words" (
    "id" TEXT NOT NULL,
    "korean" TEXT NOT NULL,
    "romanisation" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "grammaticalType" "GrammaticalType" NOT NULL,
    "topik_level" INTEGER,
    "audio_url" TEXT,

    CONSTRAINT "words_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_details" (
    "id" TEXT NOT NULL,
    "wordId" TEXT NOT NULL,
    "korean" TEXT NOT NULL,
    "romanisation" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "exampleSentence" TEXT NOT NULL,

    CONSTRAINT "word_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "particles" (
    "id" TEXT NOT NULL,
    "korean" TEXT NOT NULL,
    "romanisation" TEXT NOT NULL,
    "type" "ParticleType" NOT NULL,
    "description" TEXT NOT NULL,
    "example_sentence" TEXT NOT NULL,

    CONSTRAINT "particles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_particles" (
    "word_id" TEXT NOT NULL,
    "particle_id" TEXT NOT NULL,

    CONSTRAINT "word_particles_pkey" PRIMARY KEY ("word_id","particle_id")
);

-- CreateTable
CREATE TABLE "word_conjugations" (
    "id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "tense" "TenseType" NOT NULL,
    "politeness" "PolitenessLevelType" NOT NULL,
    "korean" TEXT NOT NULL,
    "romanisation" TEXT NOT NULL,
    "translation" TEXT NOT NULL,

    CONSTRAINT "word_conjugations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "hangul_exercises" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "mode_description" TEXT NOT NULL,
    "prompt" TEXT NOT NULL,
    "correct_choice" TEXT NOT NULL,
    "choices" TEXT[],

    CONSTRAINT "hangul_exercises_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "words_categoryId_idx" ON "words"("categoryId");

-- CreateIndex
CREATE INDEX "words_topik_level_idx" ON "words"("topik_level");

-- CreateIndex
CREATE UNIQUE INDEX "word_details_wordId_key" ON "word_details"("wordId");

-- CreateIndex
CREATE INDEX "particles_type_idx" ON "particles"("type");

-- CreateIndex
CREATE INDEX "word_particles_particle_id_idx" ON "word_particles"("particle_id");

-- CreateIndex
CREATE INDEX "word_conjugations_word_id_idx" ON "word_conjugations"("word_id");

-- CreateIndex
CREATE UNIQUE INDEX "word_conjugations_word_id_tense_politeness_key" ON "word_conjugations"("word_id", "tense", "politeness");

-- AddForeignKey
ALTER TABLE "words" ADD CONSTRAINT "words_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_details" ADD CONSTRAINT "word_details_wordId_fkey" FOREIGN KEY ("wordId") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_particles" ADD CONSTRAINT "word_particles_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_particles" ADD CONSTRAINT "word_particles_particle_id_fkey" FOREIGN KEY ("particle_id") REFERENCES "particles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_conjugations" ADD CONSTRAINT "word_conjugations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;
