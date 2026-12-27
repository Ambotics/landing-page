import type { ImageMetadata } from 'astro';

import envManufacturing from '../assets/new-for-review/env-manufacturing.jpg';
import envLogistics from '../assets/new-for-review/env-logistics.jpg';
import envRetail from '../assets/new-for-review/env-retail.jpg';
import envFoodBeverage from '../assets/new-for-review/env-food-beverage.jpg';
import envHospitality from '../assets/new-for-review/env-hospitality.jpg';

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Thesis', href: '#thesis' },
  { label: 'System', href: '#system' },
  { label: 'Applications', href: '#applications' },
  { label: 'Deployment', href: '#deployment' },
];

export interface HeroFact {
  term: string;
  detail: string;
}

export const heroFacts: HeroFact[] = [
  {
    term: 'Full-stack ownership',
    detail: 'Hardware, software, data, training, and evaluation built in-house.',
  },
  {
    term: 'Turnkey accountability',
    detail: 'Installation, daily operation, and long-term support included.',
  },
  {
    term: 'Team experience',
    detail: 'Prior work with IKEA, ABB, AstraZeneca, and Universal Robots.',
  },
];

export interface HardwareSubsystem {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  summary: string;
  detail: string;
  topPct: number;
  heightPct: number;
}

export const hardwareSubsystems: HardwareSubsystem[] = [
  {
    id: 'vision',
    code: '01',
    label: 'Stereo Vision Head',
    shortLabel: 'Vision',
    summary: 'Active pan-tilt stereoscopic perception mounted at human eye level.',
    detail: 'Sees parts arriving at arbitrary orientations and adapts continuously to workspace clutter without fixed fixtures.',
    topPct: 10,
    heightPct: 11,
  },
  {
    id: 'arms',
    code: '02',
    label: 'Dual-Arm Manipulation',
    shortLabel: 'Dual Arms',
    summary: 'Bimanual kinematics with interchangeable task-specific grippers.',
    detail: 'Coordinated two-handed handling for kitting, folding, tending, and delicate assembly tasks single arms cannot hold steady.',
    topPct: 19,
    heightPct: 45,
  },
  {
    id: 'column',
    code: '03',
    label: 'Telescoping Lift Column',
    shortLabel: 'Lift Column',
    summary: 'Rigid vertical actuation matching tables, shelves, and conveyor heights.',
    detail: 'Extends working reach across existing human workstations so your facility layout does not have to be rebuilt.',
    topPct: 35,
    heightPct: 46,
  },
  {
    id: 'base',
    code: '04',
    label: 'Wheeled Mobile Base',
    shortLabel: 'Mobile Base',
    summary: 'Compact industrial footprint built to roll between cells without cages.',
    detail: 'Locks solidly during production shifts and repositions rapidly when line priorities or batch schedules change.',
    topPct: 76,
    heightPct: 20,
  },
];

export interface StackLayer {
  index: string;
  name: string;
  description: string;
}

export const stackLayers: StackLayer[] = [
  {
    index: '01',
    name: 'Hardware',
    description:
      'Purpose-built dual-arm manipulators engineered for continuous industrial duty, rapid serviceability, and human-scale footprints.',
  },
  {
    index: '02',
    name: 'Perception & Control',
    description:
      'Closed-loop vision and compliant motion control that handles parts arriving at odd angles, shifting surfaces, and real-world tolerances.',
  },
  {
    index: '03',
    name: 'Data & Demonstration',
    description:
      'New workflows are captured through structured human demonstrations rather than weeks of custom PLC code and rigid tooling.',
  },
  {
    index: '04',
    name: 'Policy Training',
    description:
      'In-house training pipelines turn operational data into dependable manipulation policies that generalize across small batches and SKU changes.',
  },
  {
    index: '05',
    name: 'Evaluation & Operations',
    description:
      'Rigorous pre-floor benchmarking, live telemetry, and full lifecycle maintenance so performance stays reliable long after day one.',
  },
];

export interface EnvironmentCard {
  index: string;
  title: string;
  scope: string;
  description: string;
  image: ImageMetadata;
  featured: boolean;
}

export const environments: EnvironmentCard[] = [
  {
    index: '01',
    title: 'Manufacturing',
    scope: 'High-mix assembly & machine tending',
    description:
      'Component kitting, CNC loading, and light assembly across frequent batch changeovers where fixed tooling never pays back.',
    image: envManufacturing,
    featured: true,
  },
  {
    index: '02',
    title: 'Logistics & Fulfillment',
    scope: 'Sorting, decanting & order consolidation',
    description:
      'Repetitive bin picking, tote transfer, and mixed-parcel packing across fluctuating daily SKU profiles.',
    image: envLogistics,
    featured: true,
  },
  {
    index: '03',
    title: 'Retail Distribution',
    scope: 'Apparel & consumer goods preparation',
    description:
      'Folding, bagging, labeling, and store-ready replenishment for variable soft goods and boxed inventory.',
    image: envRetail,
    featured: false,
  },
  {
    index: '04',
    title: 'Food & Beverage',
    scope: 'Portioning, traying & line packaging',
    description:
      'Consistent handling of varied food vessels, trays, and packaging runs in high-hygiene commercial prep spaces.',
    image: envFoodBeverage,
    featured: false,
  },
  {
    index: '05',
    title: 'Hospitality',
    scope: 'Back-of-house linen & service logistics',
    description:
      'High-volume textile sorting, folding, and cart staging that frees staff for guest-facing work.',
    image: envHospitality,
    featured: false,
  },
];

export interface DeploymentStep {
  index: string;
  title: string;
  description: string;
}

export const deploymentSteps: DeploymentStep[] = [
  {
    index: '01',
    title: 'Operational audit',
    description:
      'Walk us through the repetitive bottleneck. We measure cycle time, variability, and true unit economics before proposing a robot.',
  },
  {
    index: '02',
    title: 'Task validation',
    description:
      'We adapt end-effectors, collect task demonstrations on your actual parts, and prove reliability against your throughput bar.',
  },
  {
    index: '03',
    title: 'Turnkey installation',
    description:
      'Our engineers deliver, position, and commission the unit directly into your existing workspace without a line of external vendors.',
  },
  {
    index: '04',
    title: 'Ongoing operation',
    description:
      'We stay responsible for uptime, retraining as products evolve, and field service long after the first week on the floor.',
  },
];
