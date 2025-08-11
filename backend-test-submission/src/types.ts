export type ShortRecord = {
  shortcode: string;
  url: string;
  createdAt: string; // ISO
  expiryAt: string;  // ISO
  clicks: Array<{
    at: string;
    referer?: string;
    source?: string;
    country?: string;
  }>;
};
