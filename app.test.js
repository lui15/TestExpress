const request = require("supertest");
const app = require("./app");

describe("GET /api/hello", () => {
  it("responds with Hello World", async () => {
    const response = await request(app).get("/api/hello");
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Hello World");
  });
});

describe("POST /api/echo", () => {
  it("responds with the same message", async () => {
    const message = "Test Message";
    const response = await request(app).post("/api/echo").send({ message });
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe(message);
  });
});
