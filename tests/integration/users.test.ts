import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { testApp as app } from "../helpers/testApp.js";
import { resetDb } from "../helpers/resetDb.js";

describe("Kasutajate API", () => {
  beforeEach(async () => {
    await resetDb();
  });

  describe("POST /users", () => {
    it.todo("loob uue kasutaja");

    it.todo("tagastab 400 kui nimi puudub");

    it.todo("tagastab 400 kui email puudub");

    it.todo("vigane email tagastab INVALID_EMAIL");

    it.todo("tagastab 409 kui email on juba kasutusel");

    it.todo("tagastab 409 kui email erineb ainult suur-/väiketähtede poolest");

    it.todo("samaaegne sama emaili loomine annab 201 ja 409 EMAIL_ALREADY_EXISTS");
  });

  describe("GET /users", () => {
    it.todo("tagastab kõik kasutajad");

    it.todo("tühi kasutajate nimekiri on []");
  });

  describe("GET /users/:id", () => {
    it.todo("tagastab kasutaja id järgi");

    it.todo("tagastab 404 kui kasutajat ei eksisteeri");

    it.todo("tagastab 400 kui id ei ole täisarv");
  });
});
