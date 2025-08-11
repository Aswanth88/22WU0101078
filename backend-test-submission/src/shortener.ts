import { nanoid } from "nanoid";
import { ShortRecord } from "./types";

/**
 * In-memory store: Map<shortcode, ShortRecord>
 * OK for timed test. For production, use DB.
 */
const store = new Map<string, ShortRecord>();

export function createShort(url: string, validityMinutes?: number, requestedShort?: string, host = "http://localhost:4000") {
  if (!validityMinutes || validityMinutes <= 0) validityMinutes = 30;
  // validate URL
  try {
    new URL(url);
  } catch (e) {
    throw new Error("invalid_url");
  }

  const now = new Date();
  const expiry = new Date(now.getTime() + validityMinutes * 60000);
  let code = requestedShort || nanoid(6);
  // collision handling: if requested short is taken, throw
  if (store.has(code)) {
    if (requestedShort) throw new Error("shortcode_unavailable");
    // if auto-generated collided, regenerate few times
    let tries = 0;
    while (store.has(code) && tries < 5) {
      code = nanoid(6);
      tries++;
    }
    if (store.has(code)) throw new Error("collision");
  }

  const rec: ShortRecord = {
    shortcode: code,
    url,
    createdAt: now.toISOString(),
    expiryAt: expiry.toISOString(),
    clicks: [],
  };
  store.set(code, rec);
  return {
    shortLink: `${host}/${code}`,
    expiry: rec.expiryAt,
    shortcode: code,
  };
}

export function getRecord(shortcode: string) {
  const r = store.get(shortcode);
  if (!r) throw new Error("not_found");
  // check expiry
  if (new Date() > new Date(r.expiryAt)) {
    store.delete(shortcode);
    throw new Error("expired");
  }
  return r;
}

export function registerClick(shortcode: string, referer?: string, source?: string, country?: string) {
  const r = store.get(shortcode);
  if (!r) throw new Error("not_found");
  r.clicks.push({ at: new Date().toISOString(), referer, source, country });
  // not removing expired here
  return r;
}

export function listStats(shortcode: string) {
  const r = store.get(shortcode);
  if (!r) throw new Error("not_found");
  return {
    shortcode: r.shortcode,
    url: r.url,
    createdAt: r.createdAt,
    expiryAt: r.expiryAt,
    totalClicks: r.clicks.length,
    clicks: r.clicks,
  };
}
