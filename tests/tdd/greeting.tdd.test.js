// tests/tdd/greeting.tdd.test.js
const request = require("supertest");
const app = require("../../app"); // Ajusta la ruta si está en raíz

describe("TDD for Greeting Endpoint", () => {
  it("should return a greeting message", async () => {
    const response = await request(app).get("/api/greeting");
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("Greeting");
  });
});
