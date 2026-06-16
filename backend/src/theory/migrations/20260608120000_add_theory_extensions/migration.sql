-- CreateEnum
CREATE TYPE "ParticleType" AS ENUM ('topic', 'subject', 'object', 'possessive', 'location', 'direction', 'conjunction', 'other');

-- CreateEnum
CREATE TYPE "TenseType" AS ENUM ('present', 'past', 'future');

-- CreateEnum
CREATE TYPE "PolitenessLevelType" AS ENUM ('casual', 'polite', 'formal');

-- AlterTable: future-ready columns on words
ALTER TABLE "words" ADD COLUMN "topik_level" INTEGER,
ADD COLUMN "audio_url" TEXT;

-- CreateIndex
CREATE INDEX "words_topik_level_idx" ON "words"("topik_level");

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
CREATE TABLE "word_tenses" (
    "id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "tense" "TenseType" NOT NULL,
    "korean" TEXT NOT NULL,
    "romanisation" TEXT NOT NULL,
    "translation" TEXT NOT NULL,

    CONSTRAINT "word_tenses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_politeness_levels" (
    "id" TEXT NOT NULL,
    "word_id" TEXT NOT NULL,
    "level" "PolitenessLevelType" NOT NULL,
    "korean" TEXT NOT NULL,
    "romanisation" TEXT NOT NULL,
    "translation" TEXT NOT NULL,

    CONSTRAINT "word_politeness_levels_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "particles_type_idx" ON "particles"("type");

-- CreateIndex
CREATE INDEX "word_particles_particle_id_idx" ON "word_particles"("particle_id");

-- CreateIndex
CREATE INDEX "word_tenses_word_id_idx" ON "word_tenses"("word_id");

-- CreateIndex
CREATE UNIQUE INDEX "word_tenses_word_id_tense_key" ON "word_tenses"("word_id", "tense");

-- CreateIndex
CREATE INDEX "word_politeness_levels_word_id_idx" ON "word_politeness_levels"("word_id");

-- CreateIndex
CREATE UNIQUE INDEX "word_politeness_levels_word_id_level_key" ON "word_politeness_levels"("word_id", "level");

-- AddForeignKey
ALTER TABLE "word_details" DROP CONSTRAINT "word_details_wordId_fkey";

-- AddForeignKey
ALTER TABLE "word_details" ADD CONSTRAINT "word_details_wordId_fkey" FOREIGN KEY ("wordId") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_particles" ADD CONSTRAINT "word_particles_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_particles" ADD CONSTRAINT "word_particles_particle_id_fkey" FOREIGN KEY ("particle_id") REFERENCES "particles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_tenses" ADD CONSTRAINT "word_tenses_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_politeness_levels" ADD CONSTRAINT "word_politeness_levels_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;
