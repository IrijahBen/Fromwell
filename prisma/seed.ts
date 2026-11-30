import { PrismaClient } from '@prisma/client';
import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const db = new PrismaClient();

async function main() {
  if ((await db.book.count()) > 0) {
    console.log('Books already exist, skipping seed.');
    return;
  }
  const dir = path.resolve(process.env.UPLOAD_DIR || './uploads');
  mkdirSync(dir, { recursive: true });
  const cover = `${randomUUID()}.webp`;
  copyFileSync(path.resolve('public/cover.webp'), path.join(dir, cover));

  await db.book.create({
    data: {
      title: '30 Days to FormWell Abs',
      description:
        'A practical 30-day home fitness guide for men. Four structured workout routines, a 30-day workout and recovery schedule, exercise instructions, Nigerian-food nutrition guidance with a 7-day meal plan, and progress trackers. No gym membership. No workout equipment.',
      price: '₦7,500',
      selarUrl: process.env.DEFAULT_SELAR_URL || 'https://selar.com/30daysabs',
      cover,
      published: true,
      featured: true,
    },
  });
  console.log('Seeded: 30 Days to FormWell Abs');
}

main().finally(() => db.$disconnect());
