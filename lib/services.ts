export interface Service {
  id: string
  slug: string
  icon: string
  title: string
  description: string
  subItems: string[]
  accent: 'blue' | 'teal'
}

export const services: Service[] = [
  {
    id: 'surveillance',
    slug: 'security-surveillance',
    icon: 'Camera',
    title: 'Security & Surveillance',
    description: 'End-to-end IP and analog CCTV camera systems with remote monitoring and video analytics integration.',
    subItems: [
      'IP Cameras (PTZ, Dome, Bullet)',
      'NVR/DVR Recording Systems',
      'Remote Monitoring Setup',
      'Video Analytics Integration',
      'Retail & Industrial Surveillance',
    ],
    accent: 'blue',
  },
  {
    id: 'cabling',
    slug: 'structured-cabling',
    icon: 'Cable',
    title: 'Structured Cabling',
    description: 'Standards-compliant Cat6/6a/7 copper and fiber optic installations with full testing and certification.',
    subItems: [
      'Cat6 / Cat6a / Cat7 UTP',
      'Single & Multi-mode Fiber Optic',
      'Cable Tray & Containment',
      'Patch Panel Termination',
      'Testing & Certification Reports',
    ],
    accent: 'teal',
  },
  {
    id: 'fire-alarm',
    slug: 'fire-alarm-detection',
    icon: 'Flame',
    title: 'Fire Alarm & Detection',
    description: 'Intelligent addressable fire alarm systems meeting international safety codes with suppression integration.',
    subItems: [
      'Addressable Fire Alarm Panels',
      'Smoke & Heat Detectors',
      'Manual Call Points',
      'Gas Suppression Integration',
      'System Commissioning & Testing',
    ],
    accent: 'blue',
  },
  {
    id: 'access-control',
    slug: 'access-control',
    icon: 'KeyRound',
    title: 'Access Control',
    description: 'RFID card and biometric access systems, door controllers, turnstiles, and visitor management.',
    subItems: [
      'RFID Card Access Systems',
      'Biometric Fingerprint & Face ID',
      'Door Controllers & Electric Locks',
      'Turnstile & Barrier Gates',
      'Visitor Management Systems',
    ],
    accent: 'teal',
  },
  {
    id: 'av-systems',
    slug: 'audio-visual-pa',
    icon: 'Volume2',
    title: 'Audio Visual & PA',
    description: 'Background music, PA, emergency evacuation systems, video conferencing, and digital signage.',
    subItems: [
      'PA & BGM Systems',
      'Emergency Voice Evacuation',
      'Video Conferencing Solutions',
      'Digital Signage Displays',
      'Projection & Video Wall Systems',
    ],
    accent: 'blue',
  },
  {
    id: 'networking',
    slug: 'data-networking-wifi',
    icon: 'Wifi',
    title: 'Data Networking & Wi-Fi',
    description: 'Enterprise LAN/WAN design, managed switches, high-density Wi-Fi, and network security.',
    subItems: [
      'LAN/WAN Design & Deployment',
      'Managed Switches & Routers',
      'Wi-Fi Access Points & Controllers',
      'UTM / Firewall Security',
      'Network Monitoring & Management',
    ],
    accent: 'teal',
  },
  {
    id: 'telephony',
    slug: 'ip-telephony-pabx',
    icon: 'Phone',
    title: 'IP Telephony & PABX',
    description: 'VoIP and PABX systems with IVR, call recording and unified communications for all environments.',
    subItems: [
      'IP PBX Systems',
      'VoIP Handsets',
      'IVR & Auto-Attendant',
      'Call Recording Solutions',
      'Unified Communications',
    ],
    accent: 'blue',
  },
  {
    id: 'bms',
    slug: 'building-management',
    icon: 'Building2',
    title: 'Building Management (BMS)',
    description: 'Centralized HVAC, lighting, energy, and security integration for smart, efficient buildings.',
    subItems: [
      'HVAC & Energy Integration',
      'Lighting Control Systems',
      'Central Monitoring Dashboard',
      'Smart Metering',
      'Fault Management & Alerts',
    ],
    accent: 'teal',
  },
]
