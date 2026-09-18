import { describe, it, expect, vi, beforeEach, type Mocked } from "vitest";
import { BookingService } from "../../src/modules/bookings/application/BookingService.js";
import type { BookingRepositoryPort } from "../../src/modules/bookings/application/ports/BookingRepositoryPort.js";
import type { WorkshopLookupPort } from "../../src/modules/bookings/application/ports/WorkshopLookupPort.js";
import type { UserLookupPort } from "../../src/modules/bookings/application/ports/UserLookupPort.js";
import type { TransactionPort } from "../../src/modules/bookings/application/ports/TransactionPort.js";

describe("BookingService", () => {
  let mockBookingRepo: Mocked<BookingRepositoryPort>;
  let service: BookingService;
  let mockWorkshopRepo: Mocked<WorkshopLookupPort>;
  let mockUserRepo: Mocked<UserLookupPort>;
  let mockTransactionPort: TransactionPort;
  beforeEach(() => {
    mockBookingRepo = { countBookings: vi.fn(), createBooking: vi.fn(), findByUserAndWorkshop: vi.fn(), findById: vi.fn(), findAll: vi.fn() };
    mockWorkshopRepo = { findById: vi.fn() };
    mockUserRepo = { findById: vi.fn() };
    mockTransactionPort = {
      runExclusiveBookingTransaction: vi.fn(async (_workshopId, work) => work({ bookingRepository: mockBookingRepo })),
    };
    service = new BookingService(mockBookingRepo, mockWorkshopRepo, mockUserRepo, mockTransactionPort);
  });

  describe("createBooking() — õnnestumine", () => {
    // Valmis näide: teenus ei vaja Prismat ega andmebaasi.
    it("loob broneeringu kui kohti on", async () => {
      mockWorkshopRepo.findById.mockResolvedValue({ id: 1, capacity: 10 });
      mockUserRepo.findById.mockResolvedValue({ id: 1 });
      mockBookingRepo.findByUserAndWorkshop.mockResolvedValue(null);
      mockBookingRepo.countBookings.mockResolvedValue(3);
      mockBookingRepo.createBooking.mockResolvedValue({ id: 1, userId: 1, workshopId: 1 });

      const result = await service.createBooking(1, 1);

      expect(result).toEqual({ id: 1, userId: 1, workshopId: 1 });
      expect(mockBookingRepo.createBooking).toHaveBeenCalledWith({ userId: 1, workshopId: 1 });
    });
  });

  describe("createBooking() — veajuhud", () => {
    it.todo("viskab vea kui workshop on täis");

    it.todo("viskab vea kui kasutaja on juba broneerinud");

    it.todo("viskab vea kui workshop ei eksisteeri");

    it.todo("viskab vea kui kasutaja ei eksisteeri");
  });

  describe("createBooking() — repository kutsed", () => {
    it.todo("kutsub createBooking õigete andmetega");

    it.todo("ei kutsu createBooking kui workshop on täis");
  });
});
