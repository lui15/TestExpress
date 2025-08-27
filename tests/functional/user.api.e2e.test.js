// tests/functional/user.api.e2e.test.js
const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../../app"); // <-- si lo pones en la raíz usa: require('../app')
const User = require("../../user"); // <-- si lo pones en la raíz usa: require('../user')

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterEach(async () => {
  await User.deleteMany();
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongoServer.stop();
});

describe("User API Functional Test", () => {
  it("should create and fetch a user", async () => {
    const userData = { name: "Juan", email: "juan@example.com" };

    const createResponse = await request(app).post("/api/users").send(userData);

    expect(createResponse.statusCode).toBe(201);

    const fetchResponse = await request(app).get("/api/users");

    expect(fetchResponse.statusCode).toBe(200);
    expect(Array.isArray(fetchResponse.body)).toBe(true);
    expect(fetchResponse.body.length).toBe(1);
    expect(fetchResponse.body[0].email).toBe(userData.email);
  });
});
