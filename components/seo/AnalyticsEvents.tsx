"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Reports taps on phone and email links to GA4. One listener covers every
 * tel:/mailto: link on the site, so new links are tracked without changes.
 *
 * click_location says where the link sat (header, footer or the page body).
 * email_inbox says which inbox, as "aog" or "office", rather than sending the
 * address itself, because GA's policy forbids email addresses in event data.
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target instanceof Element ? e.target : null;
      const link = target?.closest('a[href^="tel:"], a[href^="mailto:"]');
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      const click_location = link.closest("header")
        ? "header"
        : link.closest("footer")
          ? "footer"
          : "page";

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { click_location });
      } else {
        const email_inbox = /^mailto:aog@/i.test(href) ? "aog" : "office";
        trackEvent("email_click", { click_location, email_inbox });
      }
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
