import React, { useState } from "react";
import { TextField, Button, Stack, Paper, Typography } from "@mui/material";
import { createShort, getStats } from "../api";
import { uiLog } from "../loggerClient";

export default function ShortenForm() {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState<number | undefined>(30);
  const [shortcode, setShortcode] = useState("");
  const [result, setResult] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  async function handleCreate() {
    setErr(null);
    try {
      await uiLog("info", "shorten-form", "User requested short creation");
      const res = await createShort({ url, validity, shortcode: shortcode || undefined });
      setResult(res.data);
      await uiLog("info", "shorten-form", `Created ${res.data.shortLink}`);
    } catch (e: any) {
      setErr(e?.response?.data?.error || e.message);
      await uiLog("error", "shorten-form", `Create failed: ${e?.response?.data?.error || e.message}`);
    }
  }

  async function fetchStats(sc: string) {
    try {
      const r = await getStats(sc);
      setStats(r.data);
      await uiLog("info", "shorten-form", `Fetched stats for ${sc}`);
    } catch (e: any) {
      setErr(e?.response?.data?.error || e.message);
      await uiLog("warn", "shorten-form", `Stats fetch failed: ${e?.response?.data?.error || e.message}`);
    }
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <TextField label="Original URL" value={url} onChange={e => setUrl(e.target.value)} fullWidth />
        <TextField label="Validity (minutes)" type="number" value={validity} onChange={e => setValidity(Number(e.target.value))} />
        <TextField label="Preferred shortcode (optional)" value={shortcode} onChange={e => setShortcode(e.target.value)} />
        <Button variant="contained" onClick={handleCreate}>Create Short URL</Button>

        {err && <Typography color="error">{err}</Typography>}

        {result && (
          <div>
            <Typography variant="subtitle1">Short Link</Typography>
            <Typography>{result.shortLink}</Typography>
            <Typography variant="caption">Expiry: {result.expiry}</Typography>
            <Button onClick={() => fetchStats(new URL(result.shortLink).pathname.slice(1))}>Get Stats</Button>
          </div>
        )}

        {stats && (
          <div>
            <Typography variant="h6">Stats for {stats.shortcode}</Typography>
            <Typography>Original: {stats.url}</Typography>
            <Typography>Created: {stats.createdAt}</Typography>
            <Typography>Expiry: {stats.expiryAt}</Typography>
            <Typography>Total clicks: {stats.totalClicks}</Typography>
          </div>
        )}
      </Stack>
    </Paper>
  );
}
