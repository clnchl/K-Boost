import { Category, Word } from '@prisma/client';
import { IdParamDto } from '../common/dto/id-param.dto';
import { WordDetailResponseDto } from './dto/word-detail.response';
import { TheoryService } from './theory.service';
export declare class TheoryController {
    private readonly theoryService;
    constructor(theoryService: TheoryService);
    getCategories(): Promise<Category[]>;
    getWordsByCategory(params: IdParamDto): Promise<Word[]>;
    getWordDetail(params: IdParamDto): Promise<WordDetailResponseDto>;
}
