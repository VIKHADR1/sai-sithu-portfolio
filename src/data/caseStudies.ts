import type { ProjectId } from './portfolio'
import player from '@/assets/screenshots/aural/player.webp'
import tracks from '@/assets/screenshots/aural/tracks.webp'
import intervals from '@/assets/screenshots/aural/intervals.webp'
import practice from '@/assets/screenshots/aural/practice.webp'
import discover from '@/assets/screenshots/campuspulse/discover.webp'
import waitlist from '@/assets/screenshots/campuspulse/waitlist.webp'
import student from '@/assets/screenshots/campuspulse/student.webp'
import organizer from '@/assets/screenshots/campuspulse/organizer.webp'
import dashboard from '@/assets/screenshots/stockflow/dashboard.webp'
import products from '@/assets/screenshots/stockflow/products.webp'
import orders from '@/assets/screenshots/stockflow/orders.webp'
import editor from '@/assets/screenshots/stockflow/editor.webp'
import desktop from '@/assets/screenshots/posture-pal/desktop.webp'
import settings from '@/assets/screenshots/posture-pal/settings.webp'
import night from '@/assets/screenshots/posture-pal/night.webp'
import guide from '@/assets/screenshots/posture-pal/guide.webp'

export type Screenshot = {
  src: string
  title: string
  alt: string
}

type CaseStudy = {
  screenshots: Screenshot[]
  decision: string
  design: string
  architecture: [string, string][]
  storage: string
  records: [string, string][]
  stack: [string, string][]
}

export const caseStudies: Record<ProjectId, CaseStudy> = {
  aural: {
    screenshots: [
      {
        src: player,
        title: 'Pitch player',
        alt: 'Aural’s piano keyboard with middle C selected and controls for instrument and volume.',
      },
      {
        src: tracks,
        title: 'Training tracks',
        alt: 'Seven ear training tracks with a preview exercise for each skill.',
      },
      {
        src: intervals,
        title: 'Interval guide',
        alt: 'A staff shows the perfect fifth from C to G alongside controls to compare thirds.',
      },
      {
        src: practice,
        title: 'Note recognition',
        alt: 'A listening exercise in C major with E selected on the keyboard and a hint open.',
      },
    ],
    decision: 'How do you score an answer exactly once?',
    design:
      'A musician who loses their connection after answering a question should be able to retry without gaining extra progress. The client sends an idempotency key with each submission. The Spring Boot API stores the result in a transaction and returns the saved result when it sees the same key again.',
    architecture: [
      [
        'Listen',
        'React and Tone.js play samples from five instruments in the browser. Guests can try three questions before signing in.',
      ],
      ['Assess', 'The API checks each answer and records accuracy, response time and replays.'],
      [
        'Adapt',
        'Practice history and mastery for each skill guide which exercise comes next across seven tracks with twelve levels each.',
      ],
    ],
    storage:
      'PostgreSQL separates the history of a practice session from the learner’s current mastery. Flyway migrations keep the schema versioned alongside the application.',
    records: [
      [
        'Session → Question',
        'A session belongs to a learner. A unique sequence number within each session preserves the question order.',
      ],
      [
        'Question → Attempt',
        'Each attempt records a response, timing and replay count. A separate submission record protects retries.',
      ],
      [
        'User × Skill',
        'One state record per learner and skill keeps the current mastery available for practice selection.',
      ],
    ],
    stack: [
      ['Interface', 'React, JavaScript, TypeScript'],
      ['Audio', 'Tone.js, sampled instruments'],
      ['API', 'Java, Spring Boot'],
      ['Data & hosting', 'Neon PostgreSQL, Flyway, Render'],
    ],
  },
  campuspulse: {
    screenshots: [
      {
        src: discover,
        title: 'Event discovery',
        alt: 'CampusPulse event cards show dates, venues, points and the number of seats left.',
      },
      {
        src: waitlist,
        title: 'Waitlist filter',
        alt: 'The waitlist filter shows a full debate night with a button to join the queue.',
      },
      {
        src: student,
        title: 'Student dashboard',
        alt: 'A student’s progress toward three events, upcoming registrations and verified attendance.',
      },
      {
        src: organizer,
        title: 'Organizer console',
        alt: 'A list of upcoming events with attendee counts and links to each roster.',
      },
    ],
    decision: 'Who gets the last seat?',
    design:
      'A capacity check can go stale between reading the seat count and writing a registration. I lock the event row inside the transaction so requests for the same event take turns. When a student cancels, the first person on the waitlist moves up. The registration ID breaks ties between identical queue times.',
    architecture: [
      [
        'Discover',
        'Students browse and filter campus events, save favorites and open an event to register.',
      ],
      [
        'Reserve',
        'The Next.js server checks the signed-in student and updates registration or waitlist status through Drizzle.',
      ],
      [
        'Check in',
        'Organizers validate registrations and record attendance. A request ID lets them safely retry a check-in.',
      ],
    ],
    storage:
      'The event is the unit of coordination. Locking its row keeps seat changes consistent while students register for other events independently.',
    records: [
      [
        'User × Event',
        'One registration per student and event holds the status, check-in code and time the student joined the queue.',
      ],
      [
        'Check-in request',
        'A unique request identifier connects a retry with its original outcome, protecting attendance records from duplicate scans.',
      ],
      [
        'Saved events & tags',
        'Separate join tables support bookmarks and filtering without changing the registration workflow.',
      ],
    ],
    stack: [
      ['Interface', 'Next.js 16, React 19, Tailwind CSS'],
      ['Server', 'TypeScript, Node.js, Auth.js'],
      ['Database', 'Drizzle ORM, Neon PostgreSQL'],
      ['Hosting', 'Render Web Service and static discovery site'],
    ],
  },
  stockflow: {
    screenshots: [
      {
        src: dashboard,
        title: 'Sales dashboard',
        alt: 'Stockflow’s sales chart, top products, order totals and recent activity.',
      },
      {
        src: products,
        title: 'Product catalog',
        alt: 'A searchable inventory table with product descriptions, quantities and unit prices.',
      },
      {
        src: orders,
        title: 'Customer orders',
        alt: 'Orders listed by customer with totals, fulfillment status and service assignments.',
      },
      {
        src: editor,
        title: 'Order editor',
        alt: 'An order for two monitors and a USB-C hub with a calculated total and assigned team.',
      },
    ],
    decision: 'How should an order survive a failed edit?',
    design:
      'An order is only valid when its total agrees with its line items. I designed the Laravel API to validate the request, fetch product prices in one query and calculate the total on the server. An edit replaces the items and updates the total in one transaction. If a write fails, the previous order stays intact.',
    architecture: [
      [
        'Order entry',
        'The Vue client collects the customer, products and quantities. A public tour demonstrates the workflow with sample data.',
      ],
      [
        'Versioned API',
        'Laravel exposes inventory and order operations under /api/v1. Each signed-in account works with its own records.',
      ],
      [
        'Commit',
        'The backend writes the order, item prices and totals together. The client receives the saved order.',
      ],
    ],
    storage:
      'I modeled the inventory and order relationships in MySQL during development. The hosted application runs on Neon PostgreSQL.',
    records: [
      [
        'Customer → Orders',
        'A customer can have several orders. Each order stores its total and can be assigned to a service team.',
      ],
      [
        'Order → Order items',
        'A line references a product and keeps its own quantity, unit price and line total. Historical prices survive catalog changes.',
      ],
      [
        'Teams & history',
        'Team and employee records describe who handles the work. History entries capture record creation.',
      ],
    ],
    stack: [
      ['Client integration', 'Vue.js'],
      ['Backend', 'PHP, Laravel, REST'],
      ['Database', 'MySQL, Neon PostgreSQL'],
      ['Hosting', 'Render static demo and API service'],
    ],
  },
  'posture-pal': {
    screenshots: [
      {
        src: desktop,
        title: 'Desktop companion',
        alt: 'Pal the fox greets the user beside controls to start the camera and keep Pal on top.',
      },
      {
        src: settings,
        title: 'Reminder settings',
        alt: 'Posture Pal settings for notifications, snooze duration and posture recalibration.',
      },
      {
        src: night,
        title: 'Dark mode preview',
        alt: 'Hearts appear around Pal when the user pets the fox on the dark download page.',
      },
      {
        src: guide,
        title: 'Setup guide',
        alt: 'Instructions for installing Posture Pal, calibrating posture and moving the floating fox.',
      },
    ],
    decision: 'Can a posture coach work without uploading video?',
    design:
      'The Windows app asks for camera access, then measures five seconds of upright posture to establish a personal baseline. MediaPipe processes frames locally at up to three samples per second. The fox reacts to sustained changes in posture. Snoozing the companion for 15 to 60 minutes shuts off the camera.',
    architecture: [
      [
        'Capture',
        'The Electron app starts the camera after opt-in. The GitHub Pages site only offers a preview and installer.',
      ],
      [
        'Estimate',
        'The app downloads model and runtime assets at startup. MediaPipe then extracts pose landmarks on the device.',
      ],
      [
        'Respond',
        'The posture logic compares measurements against the baseline. The fox nudges, celebrates or naps as the user moves or steps away.',
      ],
    ],
    storage:
      'Posture Pal needs no database. Keeping the baseline and current measurements in session memory limits how much sensitive information the app retains.',
    records: [
      [
        'Calibration',
        'A short sample of upright measurements sets the reference for the current session.',
      ],
      [
        'Session state',
        'Idle, calibrating, monitoring and snoozed states determine when the app should process camera frames.',
      ],
      [
        'Optional export',
        'An explicit export saves landmark coordinates as JSON. The app does not store raw camera frames.',
      ],
    ],
    stack: [
      ['Desktop', 'Electron, Windows'],
      ['Application', 'TypeScript, Vite'],
      ['Computer vision', 'MediaPipe Tasks Vision'],
      ['Distribution', 'GitHub Pages, Windows installer'],
    ],
  },
}
