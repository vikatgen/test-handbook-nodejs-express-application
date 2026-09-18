import { describe, it, expect } from "vitest";
import request from "supertest";
import { testApp as app } from "../helpers/testApp.js";

describe("GET /health", () => {
  it("tagastab status 200", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("status", "ok");
  });
});
