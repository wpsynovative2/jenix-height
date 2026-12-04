/**
 * Browser-only helpers for the enquiry flow. Call them from event handlers
 * or effects, never during render.
 */
import { SITE } from "@/lib/site";

const ATTRIBUTION_KEY = "jh_attribution";
const LEAD_KEY = "jh_lead";
const TRACKED_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export type Attribution = Partial<Record<(typeof TRACKED_PARAMS)[number] | "referrer" | "landingPage", string>>;

/** Stores the campaign parameters of the visit's first page, so later submissions keep them. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTRIBUTION_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const data: Attribution = {};
    for (const key of TRACKED_PARAMS) {
      const value = params.get(key);
      if (value) data[key] = value.slice(0, 200);
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      data.referrer = document.referrer.slice(0, 300);
    }
    data.landingPage = window.location.href.slice(0, 300);
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(data));
  } catch {
    // storage can be unavailable (private mode); attribution is best effort
  }
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) ?? "{}") as Attribution;
  } catch {
    return {};
  }
}

export function rememberLead() {
  try {
    localStorage.setItem(LEAD_KEY, "1");
  } catch {}
}

export function hasLead(): boolean {
  try {
    return localStorage.getItem(LEAD_KEY) === "1";
  } catch {
    return false;
  }
}

export function downloadBrochure() {
  const link = document.createElement("a");
  link.href = SITE.brochure.href;
  link.download = SITE.brochure.fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
