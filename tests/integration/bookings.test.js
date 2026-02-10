const request = require("supertest");
const app = require("../../src/app");
const { resetDb } = require("../helpers/resetDb");

describe("POST /bookings", () => {
  beforeEach(async () => {
    await resetDb();
  });

  test("loob broneeringu", async () => {
    const user = await request(app)
      .post("/users")
      .send({ name: "Ada", email: "ada@test.com" });

    const workshop = await request(app)
      .post("/workshops")
      .send({ title: "Testing", capacity: 10 });

    const res = await request(app).post("/bookings").send({
      userId: user.body.id,
      workshopId: workshop.body.id,
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.userId).toBe(user.body.id);
    expect(res.body.workshopId).toBe(workshop.body.id);
  });

  test("tagastab 409 kui workshop on täis", async () => {
    const user1 = await request(app)
      .post("/users")
      .send({ name: "Ada", email: "ada@test.com" });

    const user2 = await request(app)
      .post("/users")
      .send({ name: "Bob", email: "bob@test.com" });

    const workshop = await request(app)
      .post("/workshops")
      .send({ title: "Testing", capacity: 1 });

    await request(app).post("/bookings").send({
      userId: user1.body.id,
      workshopId: workshop.body.id,
    });

    const res = await request(app).post("/bookings").send({
      userId: user2.body.id,
      workshopId: workshop.body.id,
    });

    expect(res.statusCode).toBe(409);
    expect(res.body).toHaveProperty("error");
  });

  test("tagastab 409 kui kasutaja on juba broneerinud", async () => {
    const user = await request(app)
      .post("/users")
      .send({ name: "Ada", email: "ada@test.com" });

    const workshop = await request(app)
      .post("/workshops")
      .send({ title: "Testing", capacity: 10 });

    await request(app).post("/bookings").send({
      userId: user.body.id,
      workshopId: workshop.body.id,
    });

    const res = await request(app).post("/bookings").send({
      userId: user.body.id,
      workshopId: workshop.body.id,
    });

    expect(res.statusCode).toBe(409);
    expect(res.body).toHaveProperty("error");
  });

  test("tagastab 404 kui workshop ei eksisteeri", async () => {
    const user = await request(app)
      .post("/users")
      .send({ name: "Ada", email: "ada@test.com" });

    const res = await request(app).post("/bookings").send({
      userId: user.body.id,
      workshopId: 999,
    });

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  test("error vastus sisaldab error välja", async () => {
    const res = await request(app).post("/bookings").send({
      userId: 999,
      workshopId: 999,
    });

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
    expect(res.body).toHaveProperty("error");
  });

  test("ainult üks broneering õnnestub kui 1 koht", async () => {
    const user1 = await request(app)
      .post("/users")
      .send({ name: "Ada", email: "ada@test.com" });

    const user2 = await request(app)
      .post("/users")
      .send({ name: "Bob", email: "bob@test.com" });

    const workshop = await request(app)
      .post("/workshops")
      .send({ title: "Testing", capacity: 1 });

    const [res1, res2] = await Promise.all([
      request(app)
        .post("/bookings")
        .send({ userId: user1.body.id, workshopId: workshop.body.id }),
      request(app)
        .post("/bookings")
        .send({ userId: user2.body.id, workshopId: workshop.body.id }),
    ]);

    const statuses = [res1.statusCode, res2.statusCode].sort();
    expect(statuses).toEqual([201, 409]);
  });
});
