/**
 * Google Analytics 4 events. Each name below is marked as a key event in the
 * GA property (except testimonial_submit), so it counts as a lead there.
 * Renaming one means re-marking it in GA Admin > Events, so don't.
 */
export type AnalyticsEvent =
  | "contact_form_submit"
  | "laser_wire_order_submit"
  | "testimonial_submit"
  | "phone_click"
  | "email_click";

type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/**
 * Sends a GA4 event. Does nothing unless the GA tag is on the page, which is
 * only on Vercel production builds (see components/seo/GoogleAnalytics.tsx),
 * so dev and preview never send hits.
 */
export function trackEvent(name: AnalyticsEvent, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}
