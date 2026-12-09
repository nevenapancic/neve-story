'use client';

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';

/*
 * Vercel Web Analytics (anonymous: country, device, browser, referrer).
 *
 * Personal links: share https://neve-story.vercel.app/?ref=<who> (e.g. ?ref=jansen-uva).
 * The dashboard drops query strings, so the visit is recorded as the page /ref/<who>
 * and each recipient gets their own row under "Pages".
 */
function tagPersonalLink(event: BeforeSendEvent): BeforeSendEvent {
  const url = new URL(event.url);
  const ref = (url.searchParams.get('ref') ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 48);
  if (!ref) return event;

  url.searchParams.delete('ref');
  url.pathname = `/ref/${ref}${url.pathname === '/' ? '' : url.pathname}`;
  return { ...event, url: url.toString() };
}

export default function VisitAnalytics() {
  return <Analytics beforeSend={tagPersonalLink} />;
}
