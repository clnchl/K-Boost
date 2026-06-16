"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSeedBaseDir = getSeedBaseDir;
exports.loadJson = loadJson;
exports.assertNoDuplicateIds = assertNoDuplicateIds;
exports.assertNoDuplicatePairs = assertNoDuplicatePairs;
exports.assertNoDuplicateTriples = assertNoDuplicateTriples;
exports.assertForeignKeys = assertForeignKeys;
exports.assertParticleForeignKeys = assertParticleForeignKeys;
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const baseDir = (0, node_path_1.resolve)(__dirname, '../..');
function getSeedBaseDir() {
    return baseDir;
}
async function loadJson(relativePath) {
    const absolutePath = (0, node_path_1.resolve)(baseDir, relativePath);
    const raw = await (0, promises_1.readFile)(absolutePath, 'utf-8');
    return JSON.parse(raw);
}
function assertNoDuplicateIds(items, label) {
    const seen = new Set();
    for (const item of items) {
        if (seen.has(item.id)) {
            throw new Error(`Duplicate id "${item.id}" in ${label}`);
        }
        seen.add(item.id);
    }
}
function assertNoDuplicatePairs(items, label) {
    const seen = new Set();
    for (const item of items) {
        const key = `${item.wordId}:${item.particleId}`;
        if (seen.has(key)) {
            throw new Error(`Duplicate pair "${key}" in ${label}`);
        }
        seen.add(key);
    }
}
function assertNoDuplicateTriples(items, label) {
    const seen = new Set();
    for (const item of items) {
        const key = `${item.wordId}:${item.tense}:${item.politeness}`;
        if (seen.has(key)) {
            throw new Error(`Duplicate triple "${key}" in ${label}`);
        }
        seen.add(key);
    }
}
function assertForeignKeys(items, validWordIds, label) {
    for (const item of items) {
        if (!validWordIds.has(item.wordId)) {
            throw new Error(`Unknown wordId "${item.wordId}" in ${label}`);
        }
    }
}
function assertParticleForeignKeys(items, validParticleIds, label) {
    for (const item of items) {
        if (!validParticleIds.has(item.particleId)) {
            throw new Error(`Unknown particleId "${item.particleId}" in ${label}`);
        }
    }
}
//# sourceMappingURL=load-json.js.map