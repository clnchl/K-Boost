export declare function getSeedBaseDir(): string;
export declare function loadJson<T>(relativePath: string): Promise<T>;
export declare function assertNoDuplicateIds<T extends {
    id: string;
}>(items: T[], label: string): void;
export declare function assertNoDuplicatePairs(items: Array<{
    wordId: string;
    particleId: string;
}>, label: string): void;
export declare function assertNoDuplicateTriples(items: Array<{
    wordId: string;
    tense: string;
    politeness: string;
}>, label: string): void;
export declare function assertForeignKeys(items: Array<{
    wordId: string;
}>, validWordIds: Set<string>, label: string): void;
export declare function assertParticleForeignKeys(items: Array<{
    particleId: string;
}>, validParticleIds: Set<string>, label: string): void;
