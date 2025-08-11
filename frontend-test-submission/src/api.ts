import axios from "axios";

const API_BASE = "http://localhost:4000";

export async function createShort(payload: { url: string; validity?: number; shortcode?: string }) {
  return axios.post(`${API_BASE}/shorturls`, payload);
}

export async function getStats(shortcode: string) {
  return axios.get(`${API_BASE}/shorturls/${shortcode}`);
}
