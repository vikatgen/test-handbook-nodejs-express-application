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
    it.todo("loob kasutaja edukalt");

    it.todo("email normaliseeritakse enne otsingut ja salvestamist");

    it.todo("olemasolev email annab EMAIL_ALREADY_EXISTS");
  });

  describe("createUser() — sisendi valideerimine", () => {
    it.todo("viskab vea kui nimi puudub");

    it.todo("viskab vea kui email puudub");

    it.todo("vigane email ei jõua repositorysse");
  });
});
