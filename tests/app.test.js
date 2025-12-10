import request from "supertest";
import app from "../app.js";

describe("GET /", () => {
  it("should return CI/CD message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("CI/CD Demo Working!");
  });
});
