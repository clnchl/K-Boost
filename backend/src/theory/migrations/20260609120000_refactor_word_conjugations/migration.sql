-- CreateEnum
CREATE TYPE "GrammaticalType" AS ENUM ('noun', 'verb', 'adjective', 'adverb', 'pronoun', 'particle', 'expression', 'interrogative');

-- AlterTable: move grammatical type from word_details to words
ALTER TABLE "words" ADD COLUMN "grammaticalType" "GrammaticalType";

UPDATE "words" w
SET "grammaticalType" = CASE wd."grammaticalType"
  WHEN 'Pronom' THEN 'pronoun'::"GrammaticalType"
  WHEN 'Verbe' THEN 'verb'::"GrammaticalType"
  WHEN 'Adjectif descriptif' THEN 'adjective'::"GrammaticalType"
  WHEN 'Particule' THEN 'particle'::"GrammaticalType"
  WHEN 'Nombre' THEN 'noun'::"GrammaticalType"
  WHEN 'Nom' THEN 'noun'::"GrammaticalType"
  WHEN 'Salutation' THEN 'expression'::"GrammaticalType"
  WHEN 'Mot interrogatif' THEN 'interrogative'::"GrammaticalType"
  WHEN 'Nom temporel' THEN 'noun'::"GrammaticalType"
  ELSE NULL
END
FROM "word_details" wd
WHERE w.id = wd."wordId";

UPDATE "words" SET "grammaticalType" = 'pronoun'::"GrammaticalType" WHERE "grammaticalType" IS NULL AND "categoryId" = '1';
UPDATE "words" SET "grammaticalType" = 'verb'::"GrammaticalType" WHERE "grammaticalType" IS NULL AND "categoryId" = '2';
UPDATE "words" SET "grammaticalType" = 'adjective'::"GrammaticalType" WHERE "grammaticalType" IS NULL AND "categoryId" = '3';
UPDATE "words" SET "grammaticalType" = 'particle'::"GrammaticalType" WHERE "grammaticalType" IS NULL AND "categoryId" = '4';
UPDATE "words" SET "grammaticalType" = 'noun'::"GrammaticalType" WHERE "grammaticalType" IS NULL AND "categoryId" IN ('5', '6', '8', '10');
UPDATE "words" SET "grammaticalType" = 'expression'::"GrammaticalType" WHERE "grammaticalType" IS NULL AND "categoryId" = '7';
UPDATE "words" SET "grammaticalType" = 'interrogative'::"GrammaticalType" WHERE "grammaticalType" IS NULL AND "categoryId" = '9';
UPDATE "words" SET "grammaticalType" = 'noun'::"GrammaticalType" WHERE "grammaticalType" IS NULL;

ALTER TABLE "words" ALTER COLUMN "grammaticalType" SET NOT NULL;

-- AlterTable
ALTER TABLE "word_details" DROP COLUMN "grammaticalType";

-- DropTable
DROP TABLE IF EXISTS "word_politeness_levels";
DROP TABLE IF EXISTS "word_tenses";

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

-- CreateIndex
CREATE INDEX "word_conjugations_word_id_idx" ON "word_conjugations"("word_id");

-- CreateIndex
CREATE UNIQUE INDEX "word_conjugations_word_id_tense_politeness_key" ON "word_conjugations"("word_id", "tense", "politeness");

-- AddForeignKey
ALTER TABLE "word_conjugations" ADD CONSTRAINT "word_conjugations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;
