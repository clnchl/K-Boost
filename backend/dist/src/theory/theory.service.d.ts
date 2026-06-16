import { Category, Word } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { WordDetailResponseDto } from './dto/word-detail.response';
export declare class TheoryService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getCategories(): Promise<Category[]>;
    getWordsByCategory(categoryId: string): Promise<Word[]>;
    getWordDetail(wordId: string): Promise<WordDetailResponseDto>;
}
