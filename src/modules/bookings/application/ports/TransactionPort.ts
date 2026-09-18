import type { BookingRepositoryPort } from "./BookingRepositoryPort.js";

export interface BookingTransaction { bookingRepository: BookingRepositoryPort; }
export interface TransactionPort {
  runExclusiveBookingTransaction<T>(
    workshopId: number,
    work: (repos: BookingTransaction) => Promise<T>,
  ): Promise<T>;
}
