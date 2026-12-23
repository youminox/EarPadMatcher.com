export const SITE_DOMAIN = "EarPadMatcher.com";
export const SITE_NAME = "EarPadMatcher";
export const SITE_URL = "https://earpadmatcher.com";
export const SITE_TAGLINE = "Headphone Ear Pad Fit Finder, Acoustic Guides & Replacement Parts";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE = "2026-12-17";

export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  accent: string;
  badgeText: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "sony-ear-pads-parts",
    name: "Sony Headphones Ear Pads & Parts",
    shortName: "Sony",
    eyebrow: "WH-1000XM5 · XM4 · XM3 · MDR-7506 · Pulse",
    description:
      "Snap-in clip rings, optical wear-sensor cutouts, studio MDR-7506 lip grooves, cooling gel upgrades, and ANC-safe cushions engineered for Sony headphones.",
    accent: "from-violet-500/20 to-indigo-500/10 border-violet-500/30",
    badgeText: "Sony Chassis Lab",
  },
  {
    slug: "bose-ear-pads-parts",
    name: "Bose QuietComfort & NC Replacement Parts",
    shortName: "Bose",
    eyebrow: "QC Ultra · QC45 · QC35 II · QC 2023 · NC 700",
    description:
      "10-tab locking skirt guides, L/R acoustic scrim installation, stitched vs. heat-welded cushion tests, no-solder headbands, and 2.5mm cables for Bose.",
    accent: "from-sky-500/20 to-cyan-500/10 border-sky-500/30",
    badgeText: "Bose Acoustic Fit",
  },
  {
    slug: "apple-beats-cushions",
    name: "Apple AirPods Max & Beats Cushions",
    shortName: "Apple & Beats",
    eyebrow: "AirPods Max · Studio Pro · Studio 3 · Solo 4",
    description:
      "Magnetic AirPods Max acoustic cushions, sweat covers, smart-sleep hard cases, and 3M VHB adhesive + alignment-pin replacements for Beats Studio and Solo.",
    accent: "from-rose-500/20 to-fuchsia-500/10 border-rose-500/30",
    badgeText: "Magnetic & 3M VHB",
  },
  {
    slug: "sennheiser-audiophile-pads",
    name: "Sennheiser & Studio Audiophile Ear Pads",
    shortName: "Sennheiser & Studio",
    eyebrow: "HD 600/650/6XX · HD 560S · Momentum 4 · ATH-M50x · DT 770",
    description:
      "Open-back velour acoustics, fenestrated sheepskin vs. solid leather damping, foam tuning disks, and precision pads for Sennheiser, Audio-Technica, and Beyerdynamic.",
    accent: "from-amber-500/20 to-orange-500/10 border-amber-500/30",
    badgeText: "Audiophile & Studio",
  },
  {
    slug: "gaming-headset-pads",
    name: "Logitech, Razer & HyperX Gaming Ear Pads",
    shortName: "Gaming Headsets",
    eyebrow: "Logitech G Pro X · Razer BlackShark · HyperX Cloud · Arctis",
    description:
      "Cooling gel sports-mesh upgrades, ANC nub clearance pads, detachable 3.5mm boom mics, and suspension straps for marathon PC, PS5, and Xbox sessions.",
    accent: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
    badgeText: "Esports Cooling Gel",
  },
  {
    slug: "jbl-universal-aftermarket",
    name: "JBL, Universal Sizing & Brand Showdowns",
    shortName: "JBL & Universal",
    eyebrow: "JBL Tune · Live · Quantum · 70–110mm Sizing · Brand Tests",
    description:
      "Direct-fit JBL Tune, Live, and Quantum pads, millimeter universal sizing charts, plus head-to-head showdowns comparing Wicked Cushions, Dekoni, Soulwit, Brainwavz, and Geekria.",
    accent: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30",
    badgeText: "Sizing & Showdowns",
  },
  {
    slug: "headbands-cables-cases",
    name: "Headbands, Boom Mic Cables & Hard Cases",
    shortName: "Accessories",
    eyebrow: "Zippered Wraps · BoomPro · 2.5mm/4.4mm · 1680D EVA Cases",
    description:
      "No-solder zippered headband wraps, suspension bands, CTIA/TRRS boom mic cables, balanced studio cords, USB-C DAC dongles, and crush-proof travel shells.",
    accent: "from-purple-500/20 to-violet-500/10 border-purple-500/30",
    badgeText: "Cables & Protection",
  },
  {
    slug: "care-cleaning-durability",
    name: "Cleaning, Peeling Science & Care Gear",
    shortName: "Care & Durability",
    eyebrow: "Hydrolysis · Hygiene · Alcohol-Free Kits · Non-Crushing Stands",
    description:
      "Material-specific washing guides, PU leather hydrolysis prevention, sweat-odor removal, non-crushing bar stands, and repair tools that triple headphone lifespan.",
    accent: "from-slate-400/20 to-zinc-500/10 border-slate-400/30",
    badgeText: "Maintenance Lab",
  },
];

export const CLUSTER_MAP: Record<string, ClusterMeta> = Object.fromEntries(
  CLUSTERS.map((c) => [c.slug, c])
);

export function getClusterMeta(slug: string): ClusterMeta | undefined {
  return CLUSTER_MAP[slug];
}
