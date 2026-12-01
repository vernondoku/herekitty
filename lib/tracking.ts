/**
 * Analytics + attribution. Same pattern as petrinserepeat.com:
 * - track(): push an event to the GTM dataLayer.
 * - bookingUrl(): the MoeGo link with click IDs + UTMs carried across so a booking can be attributed.
 */
import { site } from "@/data/site";

declare global {
  interface Window { dataLayer?: Record<string, unknown>[]; }
}

const PARAMS = ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const KEY = "hk_attr";

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const q = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const p of PARAMS) { const v = q.get(p); if (v) found[p] = v; }
    if (Object.keys(found).length) sessionStorage.setItem(KEY, JSON.stringify(found));
  } catch { /* storage unavailable — attribution is best-effort */ }
}

export function bookingUrl(placement: string): string {
  const u = new URL(site.booking);
  try {
    const saved = typeof window !== "undefined" ? sessionStorage.getItem(KEY) : null;
    if (saved) for (const [k, v] of Object.entries(JSON.parse(saved) as Record<string, string>)) u.searchParams.set(k, v);
  } catch { /* ignore */ }
  u.searchParams.set("utm_placement", placement);
  u.searchParams.set("utm_service", "cat");
  return u.toString();
}

export function track(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}
