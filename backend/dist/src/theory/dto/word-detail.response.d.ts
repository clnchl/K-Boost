import { GrammaticalType } from '@prisma/client';
export declare class WordDetailResponseDto {
    id: string;
    wordId: string;
    korean: string;
    romanisation: string;
    translation: string;
    exampleSentence: string;
    grammaticalType: GrammaticalType;
}
