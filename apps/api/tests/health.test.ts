import request from "supertest";
import { createApp } from "../src/app";

describe("health", () => {
  it("returns MoveX API health", async () => {
    const res = await request(createApp()).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body.service).toBe("MoveX API");
  });
});

