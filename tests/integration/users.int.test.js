// users.int.test.js
const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../../app");
const User = require("../../user");

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  // Conexión a la DB en memoria
  await mongoose.connect(uri);
});

afterEach(async () => {
  // Limpia la colección entre tests
  await User.deleteMany();
});

afterAll(async () => {
  // Cierra y limpia todo
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongoServer.stop();
});

describe("POST /api/users", () => {
  it("creates a new user", async () => {
    const newUser = { name: "John Doe", email: "john@example.com" };
    const response = await request(app).post("/api/users").send(newUser);
    expect(response.statusCode).toBe(201);
    expect(response.body.name).toBe(newUser.name);
    expect(response.body.email).toBe(newUser.email);
    expect(response.body._id).toBeDefined();
  });

  it("fails when email is duplicated", async () => {
    const u = { name: "A", email: "a@example.com" };
    await request(app).post("/api/users").send(u).expect(201);
    const dup = await request(app).post("/api/users").send(u);
    expect(dup.statusCode).toBe(400);
    expect(dup.body.error).toBeDefined();
  });
});

describe("GET /api/users", () => {
  it("fetches all users", async () => {
    await User.create({ name: "Alice", email: "alice@example.com" });
    const response = await request(app).get("/api/users");
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(1);
    expect(response.body[0].name).toBe("Alice");
  });
});
