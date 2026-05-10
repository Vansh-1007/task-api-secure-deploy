const request = require("supertest");
const app = require("../src/app");

let token;

describe("API Tests", () => {
    test("Login returns token", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({ username: "vansh" });

        expect(res.body.token).toBeDefined();
        token = res.body.token;
    });

    test("Protected route works", async () => {
        const res = await request(app)
            .get("/api/tasks")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
    });
});