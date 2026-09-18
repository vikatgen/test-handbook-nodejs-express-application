import type { BookingRepositoryPort, BookingFilter } from "./ports/BookingRepositoryPort.js";
import type { WorkshopLookupPort } from "./ports/WorkshopLookupPort.js";
import type { UserLookupPort } from "./ports/UserLookupPort.js";
import type { TransactionPort } from "./ports/TransactionPort.js";
import { NotFoundError } from "../../../shared/errors/NotFoundError.js";
import { ConflictError } from "../../../shared/errors/ConflictError.js";
import { positiveId } from "../../../shared/validation.js";

export class BookingService {
  constructor(
    private readonly bookingRepository: BookingRepositoryPort,
    private readonly workshopLookup: WorkshopLookupPort,
    private readonly userLookup: UserLookupPort,
    private readonly transactionPort: TransactionPort,
  ) {}

  async createBooking(userId: number, workshopId: number) {
    positiveId(userId);
    positiveId(workshopId);
    const workshop = await this.workshopLookup.findById(workshopId);
    if (!workshop) throw new NotFoundError("WORKSHOP_NOT_FOUND", "Workshop not found");
    if (!await this.userLookup.findById(userId)) {
      throw new NotFoundError("USER_NOT_FOUND", "User not found");
    }
    // Workshop capacity and users are immutable through this API (no PATCH/DELETE).
    // All reads/writes that race with other bookings use the locked transaction repo.
    return this.transactionPort.runExclusiveBookingTransaction(workshopId, async ({ bookingRepository }) => {
      if (await bookingRepository.findByUserAndWorkshop(userId, workshopId)) {
        throw new ConflictError("ALREADY_BOOKED", "User already booked this workshop");
      }
      if (await bookingRepository.countBookings(workshopId) >= workshop.capacity) {
        throw new ConflictError("WORKSHOP_FULL", "Workshop is full");
      }
      return bookingRepository.createBooking({ userId, workshopId });
    });
  }

  async getBookingById(id: number) {
    const booking = await this.bookingRepository.findById(positiveId(id));
    if (!booking) throw new NotFoundError("BOOKING_NOT_FOUND", "Booking not found");
    return booking;
  }

  async listBookings(filter: BookingFilter = {}) {
    if (filter.userId !== undefined) positiveId(filter.userId);
    if (filter.workshopId !== undefined) positiveId(filter.workshopId);
    return this.bookingRepository.findAll(filter);
  }
}
