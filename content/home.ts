// ─────────────────────────────────────────────────────────────────────────────
// HOME PAGE  (app/page.tsx)
// Everything you can read on the home page, top to bottom.
//
// Tip: wrap a word in *asterisks* to show it in the accent colour,
// e.g. 'From first *certification*'.
// ─────────────────────────────────────────────────────────────────────────────

import { club } from './club'

// ── 1. Hero (top of the page) ────────────────────────────────────────────────
export const hero = {
  /** Typed out over the spinning globe, one line after the other. */
  globeTitle: ['Build the future', 'on the cloud'],
  /** Small orange line above the heading. */
  label: club.university,
  /** Main heading under the globe: says who we are. */
  heading: club.name,
  joinButton: 'Join the Club', // links to club.links.join
  eventsButton: 'View Events', // links to /events
}

// ── 2. Scrolling AWS icon strips ─────────────────────────────────────────────
// Each name must match an image in /public/aws-icons (e.g. 'Lambda' → Lambda.png).
export const iconStripTop = [
  'Aurora',
  'Billing Conductor',
  'Chime',
  'Cost Explorer',
  'EC2 Auto Scaling',
  'EC2 Image Builder',
  'FSx',
  'HealthLake',
  'MQ',
  'Open 3D Engine',
  'Outposts servers',
  'Quantum Ledger Database',
  'Transit Gateway',
]

export const iconStripBottom = [
  'Lambda',
  'EC2',
  'Route 53',
  'EventBridge',
  'Fargate',
  'SageMaker Ground Truth',
  'Elastic Kubernetes Service',
  'Elastic Load Balancing',
  'Redshift',
  'Kinesis',
  'API Gateway',
  'Glue',
  'CodeDeploy',
  'Rekognition',
  'OpenSearch Service',
  'Elastic Beanstalk',
  'Elastic Container Service',
  'CodeGuru',
]

// ── 3. "See us in action" video section ──────────────────────────────────────
export const videoSection = {
  label: 'On the ground',
  heading: 'See us in action',
  allEventsButton: 'All events', // links to /events#past
}

/**
 * Short muted video loops (480×640, ~8s each).
 * `file` is the name in /public/home-reel without the extension:
 * each clip needs both  <file>.mp4  and a still image  <file>.jpg.
 */
export const videoClips = [
  { file: 'cloud-to-career-stage', event: 'Cloud to Career', caption: 'Opening the night' },
  { file: 'cloud-to-career-panel', event: 'Cloud to Career', caption: 'Industry panel' },
  { file: 'cloud-to-career-case-comp', event: 'Cloud to Career', caption: 'Live case competition' },
  { file: 'cloud-to-career-poster', event: 'Cloud to Career', caption: 'Behind the scenes' },
  { file: 'builders-summit-team', event: 'AWS Builders Summit', caption: 'The team' },
  { file: 'builders-summit-showcase', event: 'AWS Builders Summit', caption: 'Builder showcase' },
  { file: 'builders-summit-room', event: 'AWS Builders Summit', caption: 'A full room' },
  { file: 'builders-summit-networking', event: 'AWS Builders Summit', caption: 'Networking' },
]

// ── 4. "Why join" section with four cards ────────────────────────────────────
export const whyJoin = {
  label: 'Why join',
  /** Two lines. *Starred* words are shown in the accent colour. */
  heading: ['From first *certification*', 'to first cloud *job.*'],
  /**
   * `icon` can be: 'certificate', 'labs', 'people' or 'handshake'.
   * (To add another icon, see the `featureIcons` list at the top of app/page.tsx.)
   */
  cards: [
    {
      icon: 'certificate',
      title: 'Cloud Certification Tracks',
      description:
        'Structured learning paths from Cloud Practitioner through to Specialty exams. Study groups, mock exams, and peer mentoring from certified members.',
    },
    {
      icon: 'labs',
      title: 'Hands-On Labs',
      description:
        'Real AWS environments. Build serverless APIs, containerised workloads, and ML pipelines — not just theory.',
    },
    {
      icon: 'people',
      title: 'Industry Connections',
      description:
        'Hear from engineers at companies like Atlassian, Canva, REA Group, and Seek through speaker nights and mentorship programmes.',
    },
    {
      icon: 'handshake',
      title: 'Community Network',
      description: `A ${club.stats.members}+ member community spanning Computer Science, Engineering, IT, and Commerce. Your future colleagues are already here.`,
    },
  ],
} as const

// ── 5. Numbers strip (the values come from content/club.ts) ──────────────────
export const statsStrip = [
  { value: club.stats.members, suffix: '+', label: 'Active members' },
  { value: club.stats.events, suffix: '+', label: 'Events & workshops hosted' },
  { value: club.stats.certifications, suffix: '+', label: 'Certifications earned' },
  { value: club.stats.partners, suffix: '', label: 'Industry partners' },
]

// ── 6. "Ready to build" banner at the bottom ─────────────────────────────────
export const finalBanner = {
  label: 'Get started',
  heading: ['Ready to build', 'on the cloud?'],
  text: `Applications are open every semester. Join ${club.stats.members}+ students already building, learning, and connecting through AWS.`,
  joinButton: 'Apply Now', // links to club.links.join
  eventsButton: 'View events', // links to /events
  note: 'Free for all UniMelb students',
}
