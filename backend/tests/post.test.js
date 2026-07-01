jest.setTimeout(30000);

const request = require("supertest");
const app = require("../src/app");
const connectDatabase = require("../src/config/database");
const mongoose = require("mongoose");

let token;
let postId;

beforeAll(async () => {
  await connectDatabase();

  // Create + login user once for all post tests
  await request(app).post("/api/auth/register").send({
    username: "postuser",
    email: "postuser@mail.com",
    password: "123456",
    fullName: "Post User",
  });

  const loginRes = await request(app).post("/api/auth/login").send({
    email: "postuser@mail.com",
    password: "123456",
  });

  token = loginRes.body.accessToken;
});

afterAll(async () => {
   if (mongoose.connection.readyState === 1) {
    await mongoose.connection.dropDatabase();
  }

  await mongoose.disconnect();
});

describe("POST API TESTS", () => {

  it("should create a post", async () => {
    const res = await request(app)
      .post("/api/posts")
      .set("Authorization", `Bearer ${token}`)
      .send({
        caption: "Hello test post",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.post).toBeDefined();

    postId = res.body.post._id;
  });

  it("should get all posts", async () => {
    const res = await request(app).get("/api/posts");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.posts)).toBe(true);
  });

  it("should get single post", async () => {
    const res = await request(app).get(`/api/posts/${postId}`);

    expect(res.statusCode).toBe(200);
  });

  it("should like a post", async () => {
    const res = await request(app)
      .put(`/api/posts/${postId}/like`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

});