import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { testApp as app } from "../helpers/testApp.js";
import { resetDb } from "../helpers/resetDb.js";

describe("Kasutajate API", () => {
  beforeEach(async () => {
    await resetDb();
  });

  describe("POST /users", () => {
    it("loob uue kasutaja", async () => {
      // Saada korrektne nimi ja email; kontrolli staatust 201 ning kasutaja välju.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 400 kui nimi puudub", async () => {
      // Saada ainult email; kontrolli VALIDATION_ERROR veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 400 kui email puudub", async () => {
      // Saada ainult nimi; kontrolli VALIDATION_ERROR veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("vigane email tagastab INVALID_EMAIL", async () => {
      // Saada vigase formaadiga email; kontrolli staatust 400 ja veakoodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 409 kui email on juba kasutusel", async () => {
      // Loo kõigepealt kasutaja; proovi sama emailiga uuesti ja kontrolli EMAIL_ALREADY_EXISTS koodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 409 kui email erineb ainult suur-/väiketähtede poolest", async () => {
      // Loo kasutaja ja proovi sama emaili teistsuguse tõstuga; kontrolli EMAIL_ALREADY_EXISTS koodi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("samaaegne sama emaili loomine annab 201 ja 409 EMAIL_ALREADY_EXISTS", async () => {
      // Saada kaks sama emailiga päringut Promise.all abil ning kontrolli mõlemat tulemust.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("GET /users", () => {
    it("tagastab kõik kasutajad", async () => {
      // Loo kaks kasutajat ja kontrolli, et nimekirjas on mõlemad.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tühi kasutajate nimekiri on []", async () => {
      // Päri nimekirja ilma kasutajaid loomata; kontrolli staatust 200 ja tühja massiivi.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });
  });

  describe("GET /users/:id", () => {
    it("tagastab kasutaja id järgi", async () => {
      // Loo kasutaja ja loe sama kasutaja tagasi tema ID abil.
      // Arrange: valmista andmed ette. Act: käivita tegevus. Assert: kontrolli tulemust.
      expect.fail("Test on kirjutamata: asenda see rida testi teostuse ja kontrollidega.");
    });

    it("tagastab 404 kui kasutajat ei eksisteeri", async () => {
      // Päri olematut kasutajat ja kontrolli USER_NOT_FOUND veakoodi.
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
