import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { testApp as app } from "../helpers/testApp.js";
import { resetDb } from "../helpers/resetDb.js";

describe("Broneeringute API", () => {
  beforeEach(async () => {
    await resetDb();
  });

  describe("POST /bookings", () => {
    it.todo("loob broneeringu");

    it.todo("tagastab 409 kui workshop on täis");

    it.todo("tagastab 409 kui kasutaja on juba broneerinud");

    it.todo("tagastab 404 kui workshop ei eksisteeri");

    it.todo("tagastab 404 kui kasutaja ei eksisteeri");

    it.todo("tagastab ALREADY_BOOKED kui workshop on täis ja kasutaja on juba broneerinud");

    it.todo("error vastus sisaldab error välja");

    it.todo("ainult üks broneering õnnestub kui 1 koht");
  });

  describe("GET /bookings", () => {
    it.todo("tagastab ainult ühe kasutaja broneeringud kui filtreeritud userId järgi");
  });

  describe("GET /bookings/:id", () => {
    it.todo("tagastab broneeringu id järgi");

    it.todo("tagastab 404 kui broneeringut ei eksisteeri");

    it.todo("tagastab 400 kui id ei ole täisarv");
  });
});
