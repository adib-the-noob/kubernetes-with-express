// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());

app.get("/api/profile", (_req, res) => {
  res.json({
    name: "Adib Rahman",
    email: "adib@example.com",
    address: "Dhaka, Bangladesh",
  });
});

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
