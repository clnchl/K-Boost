import { PrismaClient } from '@prisma/client';

import { assertNoDuplicateIds, loadJson } from './load-json';
import type { HangulExerciseJson } from './types';

export async function seedCourses(prisma: PrismaClient): Promise<void> {
  const hangulExercises = await loadJson<HangulExerciseJson[]>(
    'src/courses/data/hangul_exercises.json',
  );

  assertNoDuplicateIds(hangulExercises, 'hangul_exercises.json');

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
