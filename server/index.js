const express = require("express");
const cors = require("cors");
require("dotenv").config();

const tugasRouter = require("./routes/tugas");
const matkulRouter = require("./routes/matkul");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, pesan: "API TugasKu jalan" });
});

app.use("/api/tugas", tugasRouter);
app.use("/api/matkul", matkulRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan di server" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
