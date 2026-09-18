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
    it.todo("loob workshop'i edukalt");
  });

  describe("createWorkshop() — sisendi valideerimine", () => {
    it.todo("viskab vea kui title puudub");

    it.todo("viskab vea kui capacity puudub");
  });
});
