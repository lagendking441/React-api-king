import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

// Aapka naya endpoint
app.get("/my-api", async (req, res) => {
  try {
    const apiUrl = "https://foreign-marna-sithaunarathnapromax-9a005c2e.koyeb.app/api/endpoint?apiKey=06e1e8b1b88d2679c340c7e1f70f025b76e8e018caffecebe2c7f70c1572ea04";

    const response = await fetch(apiUrl);
    const data = await response.json();

    res.json({
      success: true,
      source: "foreign api",
      data: data,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});