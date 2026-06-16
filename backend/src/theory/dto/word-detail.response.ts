import { GrammaticalType } from '@prisma/client';

export class WordDetailResponseDto {
  id!: string;
  wordId!: string;
  korean!: string;
  romanisation!: string;
  translation!: string;
  exampleSentence!: string;
  grammaticalType!: GrammaticalType;
}
