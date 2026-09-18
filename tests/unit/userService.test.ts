import { describe, it, expect, vi, beforeEach, type Mocked } from "vitest";
import { UserService } from "../../src/modules/users/application/UserService.js";
import type { UserRepositoryPort } from "../../src/modules/users/application/ports/UserRepositoryPort.js";

describe("UserService", () => {
  let mockUserRepo: Mocked<UserRepositoryPort>;
  let service: UserService;
  beforeEach(() => {
    mockUserRepo = { create: vi.fn(), findByEmail: vi.fn(), findById: vi.fn(), findAll: vi.fn() };
    service = new UserService(mockUserRepo);
  });

  describe("createUser() — loomine ja e-post", () => {
    it("loob kasutaja edukalt", async () => {
      // Seadista repository edukas vastus ja kontrolli loodud kasutajat.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("email normaliseeritakse enne otsingut ja salvestamist", async () => {
      // Kasuta suurte tähtedega emaili ja kontrolli repositoryle edastatud väärtusi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("olemasolev email annab EMAIL_ALREADY_EXISTS", async () => {
      // Lase emaili otsingul leida olemasolev kasutaja ja kontrolli konfliktikoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("createUser() — sisendi valideerimine", () => {
    it("viskab vea kui nimi puudub", async () => {
      // Kasuta tühja nime ja kontrolli VALIDATION_ERROR veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("viskab vea kui email puudub", async () => {
      // Kasuta tühja emaili ja kontrolli VALIDATION_ERROR veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("vigane email ei jõua repositorysse", async () => {
      // Kontrolli INVALID_EMAIL veakoodi ja seda, et kasutajat ei salvestata.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });
});
