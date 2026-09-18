import { describe, it, expect, vi, beforeEach, type Mocked } from "vitest";
import { WorkshopService } from "../../src/modules/workshops/application/WorkshopService.js";
import type { WorkshopRepositoryPort } from "../../src/modules/workshops/application/ports/WorkshopRepositoryPort.js";
import type { BookingCountPort } from "../../src/modules/workshops/application/ports/BookingCountPort.js";

describe("WorkshopService", () => {
  let mockWorkshopRepo: Mocked<WorkshopRepositoryPort>;
  let service: WorkshopService;
  let mockBookingCounter: Mocked<BookingCountPort>;
  beforeEach(() => {
    mockWorkshopRepo = { create: vi.fn(), findById: vi.fn(), findAll: vi.fn() };
    mockBookingCounter = { countBookings: vi.fn() };
    service = new WorkshopService(mockWorkshopRepo, mockBookingCounter);
  });

  describe("createWorkshop() — loomine", () => {
    it("loob workshop'i edukalt", async () => {
      // Seadista repository edukas vastus ja kontrolli loodud töötuba.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("createWorkshop() — sisendi valideerimine", () => {
    it("viskab vea kui title puudub", async () => {
      // Kasuta tühja pealkirja ja kontrolli VALIDATION_ERROR veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("viskab vea kui capacity puudub", async () => {
      // Kontrolli puuduva mahutavuse korral INVALID_CAPACITY veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });
});
