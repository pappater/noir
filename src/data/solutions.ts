import storesyncImage from '../assets/images/storesync_sculpture_1795682216175.jpg';
import shopcastImage from '../assets/images/shopcast_cinema_1795682217356.jpg';
import cribwatchImage from '../assets/images/cribwatch_sentinel_1795794245181.jpg';
import openLabImage from '../assets/images/pappater_lab_spatial_1795682218630.jpg';

export interface WorkLayer {
  index: string;
  name: string;
  detail: string;
  spec: string;
}

export interface StudioWork {
  id: 'storesync' | 'shopcast' | 'cribwatch' | 'pappater-lab';
  number: string;
  leftWord: string;
  rightWord: string;
  tagline: string;
  category: string;
  year: string;
  githubUrl: string;
  repoSlug: string;
  image: string;
  imageAlt: string;
  thesis: string;
  mechanism: string;
  stack: string[];
  layers: WorkLayer[];
  modules: string[];
}

export const STUDIO_WORKS: StudioWork[] = [
  {
    id: 'storesync',
    number: '01',
    leftWord: 'Store',
    rightWord: 'Sync',
    tagline: 'Deterministic multi-channel SKU and catalog equilibrium.',
    category: 'Commerce Architecture',
    year: '2026',
    githubUrl: 'https://github.com/pappater/StoreSync',
    repoSlug: 'pappater/StoreSync',
    image: storesyncImage,
    imageAlt: 'Monochrome architectural titanium cubes suspended over stone',
    thesis:
      'When web storefronts, physical point-of-sale registers, and external marketplaces mutate stock concurrently, naive polling drifts and oversells.',
    mechanism:
      'StoreSync reduces every storefront event into a causal, idempotent delta ledger—keeping inventory counts symmetrical across every connected node.',
    stack: ['TypeScript', 'Event Queue', 'HMAC Ingress', 'GraphQL Adapters'],
    layers: [
      {
        index: '01',
        name: 'Ingress & Signature Verification',
        detail:
          'Cryptographically verifies storefront webhooks and deduplicates retries before mutation.',
        spec: 'SHA-256 · Idempotent',
      },
      {
        index: '02',
        name: 'Canonical SKU Delta Ledger',
        detail:
          'Applies atomic +N / -N adjustments in strict causal order rather than brittle full overwrites.',
        spec: 'Causal Sequence',
      },
      {
        index: '03',
        name: 'Channel Adapter Mesh',
        detail:
          'Dispatches rate-limit-aware state updates across Web, Retail POS, and Marketplaces.',
        spec: 'Bidirectional Sync',
      },
      {
        index: '04',
        name: 'Reconciliation Audit Log',
        detail:
          'Records immutable unit transitions with source attribution for instant tracebacks.',
        spec: 'Immutable Diff',
      },
    ],
    modules: [
      'src/core/delta-ledger.ts',
      'src/ingress/webhook-verifier.ts',
      'src/adapters/web-storefront.ts',
      'src/adapters/pos-terminal.ts',
      'src/reconciler/conflict-resolver.ts',
    ],
  },
  {
    id: 'shopcast',
    number: '02',
    leftWord: 'Shop',
    rightWord: 'Cast',
    tagline: 'Live cinema broadcasting bound to synchronized product drops.',
    category: 'Spatial Broadcast',
    year: '2026',
    githubUrl: 'https://github.com/pappater/ShopCast',
    repoSlug: 'pappater/ShopCast',
    image: shopcastImage,
    imageAlt: 'Monochrome editorial cinema lens resting on sculpted stone',
    thesis:
      'Conventional livestreams scatter viewers out to external tabs, breaking momentum at the exact second a product is revealed.',
    mechanism:
      'ShopCast binds a real-time producer cue timeline directly to the video stream—spotlighting variants and reserving inventory through StoreSync in lockstep.',
    stack: ['React', 'WebSockets', 'Cue Timeline', 'Edge Reservation'],
    layers: [
      {
        index: '01',
        name: 'Producer Cue Director',
        detail:
          'Allows hosts to pin, swap, and spotlight catalog drops live without interrupting playback.',
        spec: 'Live Timeline',
      },
      {
        index: '02',
        name: 'Synchronized Viewer Overlay',
        detail:
          'Surfaces variant selection and instant claim controls cleanly alongside the stream frame.',
        spec: 'Zero Layout Shift',
      },
      {
        index: '03',
        name: 'Audience Pulse & Drop Locks',
        detail:
          'Coordinates concurrent viewer claims cleanly during high-velocity drops.',
        spec: 'Edge Fanout',
      },
      {
        index: '04',
        name: 'StoreSync Stock Bridge',
        detail:
          'Decrements live broadcast claims directly against StoreSync warehouse ledgers.',
        spec: 'Native Bridge',
      },
    ],
    modules: [
      'src/stage/broadcast-player.tsx',
      'src/director/cue-controller.ts',
      'src/overlay/pinned-product-card.tsx',
      'src/realtime/audience-channel.ts',
      'src/bridge/storesync-connector.ts',
    ],
  },
  {
    id: 'cribwatch',
    number: '03',
    leftWord: 'Crib',
    rightWord: 'Watch',
    tagline: 'Calm acoustic and motion telemetry for quiet sanctuary oversight.',
    category: 'Ambient Telemetry',
    year: '2026',
    githubUrl: 'https://github.com/pappater/CribWatch',
    repoSlug: 'pappater/CribWatch',
    image: cribwatchImage,
    imageAlt: 'Monochrome matte black acoustic dome nested inside concentric alabaster stone rings',
    thesis:
      'Traditional monitors either flood caregivers with false noise alarms or upload continuous nursery streams to distant third-party clouds.',
    mechanism:
      'CribWatch evaluates sound cadence, micro-motion intervals, and ambient room thresholds locally—emitting tranquil, verified signals only when attention is genuinely needed.',
    stack: ['Local Edge', 'Acoustic FFT', 'Motion Window', 'Low-Latency Alert'],
    layers: [
      {
        index: '01',
        name: 'Local Acoustic Envelope',
        detail:
          'Filters ambient room hum and isolates rhythmic cry or restlessness signatures on-device.',
        spec: 'On-Device FFT',
      },
      {
        index: '02',
        name: 'Stillness & Stirring Cadence',
        detail:
          'Tracks subtle posture shifts and quiet-interval streaks without invasive cloud recording.',
        spec: 'Motion Window',
      },
      {
        index: '03',
        name: 'Adaptive Threshold Gate',
        detail:
          'Balances sensitivity across quiet rest, light stirring, and sustained alert states.',
        spec: 'Zero False Noise',
      },
      {
        index: '04',
        name: 'Caregiver Dispatch',
        detail:
          'Delivers crisp state transitions and calm timeline markers directly to paired devices.',
        spec: 'Local First',
      },
    ],
    modules: [
      'src/audio/cadence-classifier.ts',
      'src/motion/micro-delta-tracker.ts',
      'src/thresholds/quiet-gate.ts',
      'src/dispatch/sentinel-stream.ts',
      'src/ui/ambient-timeline.tsx',
    ],
  },
  {
    id: 'pappater-lab',
    number: '04',
    leftWord: 'Open',
    rightWord: 'Lab',
    tagline: 'A parent studio built to architect any software solution next.',
    category: 'Parent House',
    year: '2026',
    githubUrl: 'https://github.com/pappater',
    repoSlug: 'github.com/pappater',
    image: openLabImage,
    imageAlt: 'Monochrome kinetic porcelain discs balanced in equilibrium',
    thesis:
      'Software conglomerates dilute sharp ideas under layers of ceremony. Small, focused systems deserve sculptural craft.',
    mechanism:
      'Pappater incubates independent tools—spanning commerce grids, live media, ambient telemetry, and developer utilities—under one disciplined roof.',
    stack: ['Systems Architecture', 'Kinetic Web', 'Type Specimens', 'Bespoke Code'],
    layers: [
      {
        index: '01',
        name: 'Problem Isolation',
        detail:
          'Identify the exact friction worth solving before writing a single line of interface.',
        spec: 'First Principles',
      },
      {
        index: '02',
        name: 'Typographic & Structural Symmetry',
        detail:
          'Treat code and visual rhythm as a single balanced composition.',
        spec: 'Monochrome Craft',
      },
    ],
    modules: [
      'pappater/StoreSync',
      'pappater/ShopCast',
      'pappater/CribWatch',
      'pappater/experiments/*',
    ],
  },
];

export const STUDIO_EXPERIMENTS = [
  { index: '01', title: 'Commerce Infrastructure', partner: 'StoreSync', year: '2026' },
  { index: '02', title: 'Live Broadcast Cinema', partner: 'ShopCast', year: '2026' },
  { index: '03', title: 'Ambient Sanctuary Telemetry', partner: 'CribWatch', year: '2026' },
  { index: '04', title: 'Symmetrical Type Systems', partner: 'Pappater Type', year: '2026' },
  { index: '05', title: 'Bespoke Studio Builds', partner: 'Any Domain', year: '2026' },
];
