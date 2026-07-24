const express = require("express");
const cors = require("cors");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        error: "URL is required.",
      });
    }

    const start = Date.now();

    const response = await axios.get(url, {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/138.0 Safari/537.36",
        Accept: "text/html",
      },
      validateStatus: () => true,
    });

    const end = Date.now();

    // HTTP Error
    if (response.status >= 400) {
      return res.status(response.status).json({
        error: `Website returned HTTP ${response.status}`,
      });
    }

    // Non HTML Response
    if (
      !response.headers["content-type"] ||
      !response.headers["content-type"].includes("text/html")
    ) {
      return res.status(400).json({
        error: "The provided URL is not an HTML webpage.",
      });
    }

    const html = response.data;

    const $ = cheerio.load(html);

    const title = $("title").text().trim() || "Not Found";

    const metaDescription =
      $('meta[name="description"]').attr("content") || "Not Found";

    const h1Count = $("h1").length;

    const imagesMissingAlt = $("img:not([alt])").length;

    const wordCount = $("body")
      .text()
      .replace(/\s+/g, " ")
      .trim()
      .split(" ").length;

    res.json({
      status: response.status,
      responseTime: `${end - start} ms`,
      title,
      metaDescription,
      h1Count,
      imagesMissingAlt,
      wordCount,
    });
  } catch (error) {
    if (error.code === "ECONNABORTED") {
      return res.status(408).json({
        error: "Request timed out.",
      });
    }

    if (error.code === "ENOTFOUND") {
      return res.status(404).json({
        error: "Website not found.",
      });
    }

    return res.status(500).json({
      error: error.message,
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});