import { Prisma, type PrismaClient } from "@prisma/client";
import type { Booking } from "../domain/Booking.js";
import type { BookingRepositoryPort, BookingFilter } from "../application/ports/BookingRepositoryPort.js";
import { ConflictError } from "../../../shared/errors/ConflictError.js";

export class PrismaBookingRepository implements BookingRepositoryPort {
  constructor(private readonly prisma: PrismaClient | Prisma.TransactionClient) {}
  async countBookings(workshopId: number): Promise<number> {
    return this.prisma.booking.count({ where: { workshopId } });
  }
  async createBooking(data: Omit<Booking, "id">): Promise<Booking> {
    try {
      return await this.prisma.booking.create({ data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new ConflictError("ALREADY_BOOKED", "User already booked this workshop");
      }
      throw error;
    }
  }
  async findById(id: number): Promise<Booking | null> {
    return this.prisma.booking.findUnique({ where: { id } });
  }
  async findByUserAndWorkshop(userId: number, workshopId: number): Promise<Booking | null> {
    return this.prisma.booking.findUnique({ where: { userId_workshopId: { userId, workshopId } } });
  }
  async findAll(filter: BookingFilter = {}): Promise<Booking[]> {
    return this.prisma.booking.findMany({ where: filter, orderBy: { id: "asc" } });
  }
}
