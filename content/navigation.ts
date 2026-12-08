// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION
// Links in the top navbar and the footer.
// To add a page to the menu, add a line to `navbarLinks`.
// ─────────────────────────────────────────────────────────────────────────────

/** Pages shown in the top navbar (desktop and mobile menu). */
export const navbarLinks = [
  { href: '/events', label: 'Events' },
  { href: '/team', label: 'Team' },
  { href: '/connect', label: 'Connect' },
]

/** Text on the "Join" button in the navbar. It links to club.links.join. */
export const navbarJoinLabel = 'Join the Club'

/** Footer: "Navigation" column. A "Join" link to club.links.join is added after these. */
export const footerNavigation = {
  heading: 'Navigation',
  links: [
    { href: '/', label: 'Home' },
    { href: '/team', label: 'Team' },
    { href: '/events', label: 'Events' },
  ],
  joinLabel: 'Join',
}

/** Footer: "Resources" column (external links, open in a new tab). */
export const footerResources = {
  heading: 'Resources',
  links: [
    { href: 'https://aws.amazon.com', label: 'AWS Console' },
    { href: 'https://aws.amazon.com/certification', label: 'Certifications' },
    { href: 'https://aws.amazon.com/free', label: 'Free Tier' },
    { href: 'https://docs.aws.amazon.com', label: 'Documentation' },
  ],
}

/** Footer: heading of the "Contact" column. The email and address come from content/club.ts. */
export const footerContactHeading = 'Contact'
