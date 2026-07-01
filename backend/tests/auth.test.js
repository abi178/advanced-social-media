jest.setTimeout(30000);

const request = require("supertest");
const app = require("../src/app");
const connectDatabase = require("../src/config/database");
const mongoose = require("mongoose");

let token;

beforeAll(async () => {
  await connectDatabase();
});

afterAll(async () => {
   if (mongoose.connection.readyState === 1) {
    await mongoose.connection.dropDatabase();
  }

  await mongoose.disconnect();
});

describe("AUTH API TESTS", () => {

  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "testuser1",
        email: "test1@mail.com",
        password: "123456",
        fullName: "Test User",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it("should login user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test1@mail.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.accessToken).toBeDefined();

    token = res.body.accessToken;
  });

  it("should get current user", async () => {
    const res = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.user).toBeDefined();
  });

});