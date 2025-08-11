import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createShort, getRecord, registerClick, listStats } from "./shortener";
import { sendLog } from "local-logging-middleware";

dotenv.config();
process.env.EVAL_ACCESS_TOKEN = process.env.EVAL_ACCESS_TOKEN || "";

const PORT = process.env.PORT || 4000;
const HOSTNAME = process.env.HOSTNAME || `http://localhost:${PORT}`;

const app = express();
app.use(cors());
app.use(express.json());

// Create short URL
app.post("/shorturls", async (req, res) => {
  const { url, validity, shortcode } = req.body || {};
  try {
    const out = createShort(url, validity, shortcode, HOSTNAME);
    await sendLog("backend", "info", "controller", `Created short ${out.shortcode} for ${url}`);
    res.status(201).json({ shortLink: out.shortLink, expiry: out.expiry });
  } catch (err: any) {
    await sendLog("backend", "error", "controller", `Create short failed: ${err.message}`);
    if (err.message === "invalid_url") return res.status(400).json({ error: "invalid url" });
    if (err.message === "shortcode_unavailable") return res.status(409).json({ error: "shortcode unavailable" });
    return res.status(500).json({ error: "server_error" });
  }
});

// Redirect route
app.get("/:code", async (req, res) => {
  const code = req.params.code;
  try {
    const rec = getRecord(code);
    // record click
    registerClick(code, req.get("referer") || undefined, req.get("user-agent") || undefined);
    await sendLog("backend", "info", "router", `Redirecting ${code} -> ${rec.url}`);
    res.redirect(rec.url);
  } catch (err: any) {
    await sendLog("backend", "warn", "router", `Redirect failed for ${code}: ${err.message}`);
    if (err.message === "not_found" || err.message === "expired") return res.status(404).json({ error: "not_found_or_expired" });
    return res.status(500).json({ error: "server_error" });
  }
});

// Stats endpoint
app.get("/shorturls/:code", async (req, res) => {
  const code = req.params.code;
  try {
    const stats = listStats(code);
    await sendLog("backend", "info", "controller", `Stats requested for ${code}`);
    res.json(stats);
  } catch (err: any) {
    await sendLog("backend", "warn", "controller", `Stats failed for ${code}: ${err.message}`);
    if (err.message === "not_found") return res.status(404).json({ error: "not_found" });
    return res.status(500).json({ error: "server_error" });
  }
});

app.get("/api/stats", async (req, res) => {
  try {
    const stats = [
      { name: "Total Short Links", value: 123 },
      { name: "Total Clicks", value: 456 },
      { name: "Uptime (seconds)", value: process.uptime().toFixed(0) },
    ];

    await sendLog("backend", "info", "controller", `Stats requested for system`);
    res.json(stats);
  } catch (err: any) {
    await sendLog("backend", "error", "controller", `Stats failed: ${err.message}`);
    res.status(500).json({ error: "server_error" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running at ${HOSTNAME}`);
});
