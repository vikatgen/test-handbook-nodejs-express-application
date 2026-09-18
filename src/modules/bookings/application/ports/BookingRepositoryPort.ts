import type { Booking } from "../../domain/Booking.js";

export interface BookingFilter { userId?: number; workshopId?: number; }
export interface BookingRepositoryPort {
  countBookings(workshopId: number): Promise<number>;
  createBooking(data: Omit<Booking, "id">): Promise<Booking>;
  findById(id: number): Promise<Booking | null>;
  findByUserAndWorkshop(userId: number, workshopId: number): Promise<Booking | null>;
  findAll(filter?: BookingFilter): Promise<Booking[]>;
}
