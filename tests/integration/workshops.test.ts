import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { testApp as app } from "../helpers/testApp.js";
import { resetDb } from "../helpers/resetDb.js";

describe("Töötubade API", () => {
  beforeEach(async () => {
    await resetDb();
  });

  describe("POST /workshops", () => {
    it("loob uue workshop'i", async () => {
      // Saada pealkiri ja positiivne mahutavus; kontrolli staatust 201 ning töötoa välju.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 400 kui title puudub", async () => {
      // Saada ainult mahutavus ja kontrolli VALIDATION_ERROR veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 400 kui capacity on negatiivne või murdarv", async () => {
      // Proovi negatiivset mahutavust ja murdarvu; kontrolli INVALID_CAPACITY veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("GET /workshops", () => {
    it("tagastab töötubade nimekirja koos availableSpots väljaga", async () => {
      // Loo töötuba ja broneering; kontrolli nimekirjas vabade kohtade arvu.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("GET /workshops/:id", () => {
    it("tagastab töötoa id järgi", async () => {
      // Loo töötuba ja kontrolli ID järgi lugedes ka availableSpots väärtust.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 404 kui töötuba ei eksisteeri", async () => {
      // Päri olematut töötuba ja kontrolli WORKSHOP_NOT_FOUND veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 400 kui id ei ole täisarv", async () => {
      // Kasuta ID asemel abc ja kontrolli INVALID_ID veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });
});
