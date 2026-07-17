export const NAV_LINKS = [
  { href: '/', label: 'home', index: '01' },
  { href: '/features', label: 'features', index: '02' },
  { href: '/how-it-works', label: 'how it works', index: '03' },
  { href: '/waitlist', label: 'waitlist', index: '04' },
] as const;

export const BRAND = "let's calendar";

/** Product isn't public yet — every "get started" path leads to the waitlist,
 *  never to the live app. */
export const WAITLIST_ROUTE = '/waitlist';
