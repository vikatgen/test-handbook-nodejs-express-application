const request = require("supertest");
const app = require("../../src/app");
const { resetDb } = require("../helpers/resetDb");

describe("POST /workshops", () => {
  beforeEach(async () => {
    await resetDb();
  });

  test("loob uue workshop'i", async () => {
    const res = await request(app)
      .post("/workshops")
      .send({ title: "Node.js Testing", capacity: 10 });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe("Node.js Testing");
    expect(res.body.capacity).toBe(10);
  });

  test("tagastab 400 kui title puudub", async () => {
    const res = await request(app)
      .post("/workshops")
      .send({ capacity: 10 });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});
