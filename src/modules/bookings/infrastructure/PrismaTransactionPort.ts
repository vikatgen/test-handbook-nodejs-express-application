import { Prisma, type PrismaClient } from "@prisma/client";
import type { TransactionPort, BookingTransaction } from "../application/ports/TransactionPort.js";
import type { BookingRepositoryPort } from "../application/ports/BookingRepositoryPort.js";
import { NotFoundError } from "../../../shared/errors/NotFoundError.js";

export class PrismaTransactionPort implements TransactionPort {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly createRepository: (tx: Prisma.TransactionClient) => BookingRepositoryPort,
  ) {}

  async runExclusiveBookingTransaction<T>(
    workshopId: number,
    work: (repos: BookingTransaction) => Promise<T>,
  ): Promise<T> {
    return this.prisma.$transaction(async tx => {
      const rows = await tx.$queryRaw<{ id: number }[]>`
        SELECT id FROM "Workshop" WHERE id = ${workshopId} FOR UPDATE
      `;
      if (!rows.length) throw new NotFoundError("WORKSHOP_NOT_FOUND", "Workshop not found");
      return work({ bookingRepository: this.createRepository(tx) });
    }, {
      // The count after acquiring the lock must see the previous holder's commit.
      isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted,
      maxWait: 10000,
      timeout: 10000,
    });
  }
}
