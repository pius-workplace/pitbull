import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  // Prices are intentionally not seeded until PITBULL confirms its real packages.
  console.log('Database connected. Add verified membership plans when pricing is confirmed.');
}
main().finally(async () => prisma.$disconnect());
