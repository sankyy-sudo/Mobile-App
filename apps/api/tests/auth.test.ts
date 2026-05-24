import request from "supertest";
import { createApp } from "../src/app";
import { signTokens } from "../src/services/token.service";

describe("auth production flows", () => {
  it("refreshes access tokens with a valid refresh token", async () => {
    const tokens = signTokens({ id: "user_1", phone: "+919999999999", role: "USER" });

    const res = await request(createApp())
      .post("/api/v1/auth/refresh")
      .send({ refreshToken: tokens.refreshToken });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toEqual(expect.any(String));
    expect(res.body.data.refreshToken).toEqual(expect.any(String));
  });

  it("rejects protected routes without a bearer token", async () => {
    const res = await request(createApp()).get("/api/v1/rides/history");

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("returns structured validation errors", async () => {
    const res = await request(createApp())
      .post("/api/v1/auth/refresh")
      .send({ refreshToken: "short" });

    expect(res.status).toBe(422);
    expect(res.body.message).toBe("Validation failed");
  });
});

