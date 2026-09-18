import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { setTimeout } from "node:timers/promises";

const prisma = new PrismaClient();
const deadline = Date.now() + 30_000;
try {
  while (true) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      console.log("PostgreSQL is ready");
      break;
    } catch {
      if (Date.now() >= deadline) {
        console.error("PostgreSQL did not become ready within 30 seconds. Check docker compose logs db.");
        process.exitCode = 1;
        break;
      }
      await setTimeout(250);
    }
  }
} finally {
  await prisma.$disconnect();
}
