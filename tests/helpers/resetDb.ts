import { afterAll } from "vitest";
import { prisma } from "../../src/shared/prisma/client.js";

export async function resetDb() {
  const url = new URL(process.env.DATABASE_URL ?? "");
  if (process.env.NODE_ENV !== "test" || url.pathname !== "/app_test") {
    throw new Error("Database reset is only allowed in the app_test database with NODE_ENV=test");
  }
  await prisma.$transaction([
    prisma.booking.deleteMany(), prisma.user.deleteMany(), prisma.workshop.deleteMany(),
  ]);
}
afterAll(async () => { await prisma.$disconnect(); });
