const request = require("supertest");
const express = require("express");

const app = express();

app.use(express.json());

app.post("/analyze", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      error: "URL is required."
    });
  }

  res.status(200).json({
    status: 200,
    title: "Example Domain"
  });
});

describe("POST /analyze", () => {

  test("should return 400 when URL is missing", async () => {

    const res = await request(app)
      .post("/analyze")
      .send({});

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe("URL is required.");

  });

  test("should return 200 for valid request", async () => {

    const res = await request(app)
      .post("/analyze")
      .send({
        url: "https://example.com"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe(200);
    expect(res.body.title).toBe("Example Domain");

  });

});