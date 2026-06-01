const request = require("supertest");
const app = require("../src/app");

describe("Banking API", () => {
  test("GET /health should return ok", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("GET /accounts/:accountId/balance should return account balance", async () => {
    const response = await request(app).get("/accounts/A1001/balance");

    expect(response.statusCode).toBe(200);
    expect(response.body.accountId).toBe("A1001");
    expect(response.body.balance).toBe(12500.75);
    expect(response.body.currency).toBe("SGD");
  });

  test("GET /accounts/:accountId/balance should return 404 for unknown account", async () => {
    const response = await request(app).get("/accounts/UNKNOWN/balance");

    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe("Account not found");
  });
});
