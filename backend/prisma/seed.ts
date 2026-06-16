/// <reference types="node" />
import { PrismaClient } from '@prisma/client';

import { seedCourses } from './seed/courses.seed';
import { getSeedBaseDir } from './seed/load-json';
import { seedTheory } from './seed/theory.seed';

const prisma = new PrismaClient();

async function main() {
  console.log('Seed cwd:', process.cwd());
  console.log('Seed baseDir:', getSeedBaseDir());

  await seedTheory(prisma);
  await seedCourses(prisma);

  console.log('Seed completed successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
