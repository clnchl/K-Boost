"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCourses = seedCourses;
const load_json_1 = require("./load-json");
async function seedCourses(prisma) {
    const hangulExercises = await (0, load_json_1.loadJson)('src/courses/data/hangul_exercises.json');
    (0, load_json_1.assertNoDuplicateIds)(hangulExercises, 'hangul_exercises.json');
    console.log('Courses seed counts:', {
        hangulExercises: hangulExercises.length,
    });
    for (const exercise of hangulExercises) {
        await prisma.hangulExercise.upsert({
            where: { id: exercise.id },
            update: {
                title: exercise.title,
                modeDescription: exercise.modeDescription,
                prompt: exercise.prompt,
                correctChoice: exercise.correctChoice,
                choices: exercise.choices,
            },
            create: {
                id: exercise.id,
                title: exercise.title,
                modeDescription: exercise.modeDescription,
                prompt: exercise.prompt,
                correctChoice: exercise.correctChoice,
                choices: exercise.choices,
            },
        });
    }
}
//# sourceMappingURL=courses.seed.js.map