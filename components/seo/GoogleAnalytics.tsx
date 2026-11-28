import Script from "next/script";
import { site } from "@/lib/site";
import AnalyticsEvents from "@/components/seo/AnalyticsEvents";

/**
 * Google Analytics 4 tag. Rendered only on Vercel production builds, so local
 * dev and preview deployments don't add fake visits to IAS's reports.
 * Page views on client-side navigation are picked up by GA4's enhanced
 * measurement (browser history events), which is on by default.
 */
export function GoogleAnalytics() {
  // The click listener is always mounted, but it sends nothing unless the tag
  // below has defined window.gtag. That also lets it be tested locally.
  if (process.env.VERCEL_ENV !== "production") return <AnalyticsEvents />;

  const id = site.gaMeasurementId;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
      <AnalyticsEvents />
    </>
  );
}
