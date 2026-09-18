import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { testApp as app } from "../helpers/testApp.js";
import { resetDb } from "../helpers/resetDb.js";

describe("Töötubade API", () => {
  beforeEach(async () => {
    await resetDb();
  });

  describe("POST /workshops", () => {
    it.todo("loob uue workshop'i");

    it.todo("tagastab 400 kui title puudub");

    it.todo("tagastab 400 kui capacity on negatiivne või murdarv");
  });

  describe("GET /workshops", () => {
    it.todo("tagastab töötubade nimekirja koos availableSpots väljaga");
  });

  describe("GET /workshops/:id", () => {
    it.todo("tagastab töötoa id järgi");

    it.todo("tagastab 404 kui töötuba ei eksisteeri");

    it.todo("tagastab 400 kui id ei ole täisarv");
  });
});
