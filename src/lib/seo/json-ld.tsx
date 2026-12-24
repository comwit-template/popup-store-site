import type { SiteContent } from "@/lib/site";
import { siteConfig } from "./site-config";

/**
 * Insert JSON-LD structured data.
 *
 * In a layout/page:
 *   <JsonLd data={websiteJsonLd()} />
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** WebSite schema describing the site (recommended in the root layout). */
export function websiteJsonLd(overrides: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    ...overrides,
  };
}

/** Event schema: search engines show the dates and the place. Only for a real event, never for the sample. */
export function eventJsonLd({ event, days, place, share, contact }: SiteContent) {
  const [first, last] = [days[0], days[days.length - 1]];
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: share.description,
    startDate: `${first.date}T${first.open}:00+09:00`,
    endDate: `${last.date}T${last.close}:00+09:00`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: place.name, address: place.address },
    ...(contact.host ? { organizer: { "@type": "Organization", name: contact.host } } : {}),
  };
}
