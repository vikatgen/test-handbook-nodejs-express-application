import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { testApp as app } from "../helpers/testApp.js";
import { resetDb } from "../helpers/resetDb.js";

describe("Broneeringute API", () => {
  beforeEach(async () => {
    await resetDb();
  });

  describe("POST /bookings", () => {
    it("loob broneeringu", async () => {
      // Loo kasutaja ja vaba kohaga töötuba; kontrolli broneeringu staatust 201 ning välju.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 409 kui workshop on täis", async () => {
      // Täida ühe kohaga töötuba ja proovi teise kasutajaga; kontrolli WORKSHOP_FULL koodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 409 kui kasutaja on juba broneerinud", async () => {
      // Kontrolli esimese broneeringu 201 vastust, seejärel korduspäringu ALREADY_BOOKED veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 404 kui workshop ei eksisteeri", async () => {
      // Kasuta olemasolevat kasutajat ja olematut töötuba; kontrolli WORKSHOP_NOT_FOUND koodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 404 kui kasutaja ei eksisteeri", async () => {
      // Kasuta olemasolevat töötuba ja olematut kasutajat; kontrolli USER_NOT_FOUND koodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab ALREADY_BOOKED kui workshop on täis ja kasutaja on juba broneerinud", async () => {
      // Broneeri ainus koht ja korda sama kasutaja päringut; kontrolli ALREADY_BOOKED koodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("error vastus sisaldab error välja", async () => {
      // Tekita veavastus ja kontrolli error objekti code ning message välju.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("ainult üks broneering õnnestub kui 1 koht", async () => {
      // Loo kaks kasutajat ja üks koht; saada Promise.all abil kaks päringut ning kontrolli staatuseid 201 ja 409.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("GET /bookings", () => {
    it("tagastab ainult ühe kasutaja broneeringud kui filtreeritud userId järgi", async () => {
      // Loo eri kasutajate broneeringud ja kontrolli userId filtri tulemust.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("GET /bookings/:id", () => {
    it("tagastab broneeringu id järgi", async () => {
      // Loo kasutaja, töötuba ja broneering; loe broneering ID järgi tagasi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 404 kui broneeringut ei eksisteeri", async () => {
      // Päri olematut broneeringut ja kontrolli BOOKING_NOT_FOUND koodi.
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
