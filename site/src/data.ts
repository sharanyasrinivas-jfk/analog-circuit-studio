/**
 * All site content lives here so pages stay purely presentational.
 * Every number below is a simulation result transcribed from the linked report.
 */

export type Metric = readonly [label: string, value: string];

export interface Design {
  /** Folder name under /designs; also the URL slug of its report and figures. */
  slug: string;
  anchor: string;
  code: string;
  label: string;
  title: string;
  focus: string;
  description: string;
  metrics: Metric[];
  methods: string[];
  /** Result context shown in the expandable notes. */
  notes: string;
  schematicAlt: string;
}

export const miniProjects: Design[] = [
  {
    slug: "01-two-stage-miller-ota",
    anchor: "miller",
    code: "MP-01",
    label: "Mini project 01 · Cadence Lab 9",
    title: "Two-stage Miller OTA",
    focus: "Amplifier design / frequency compensation",
    description:
      "A two-stage operational transconductance amplifier designed from gain, bandwidth, phase-margin, and slew-rate constraints.",
    metrics: [
      ["Open-loop gain", "71.15 dB"],
      ["GBW", "6.126 MHz"],
      ["Phase margin", "75.23°"],
      ["Slew rate", "5.08 V/µs"],
    ],
    methods: ["Small-signal analysis", "Miller compensation", "AC & transient"],
    notes:
      "Hand analysis predicts 71.20 dB gain, 6.231 MHz GBW, and 5.00 V/µs slew rate. The report compares these estimates with transistor-level AC and transient simulation.",
    schematicAlt: "Two-stage Miller OTA transistor-level schematic",
  },
  {
    slug: "02-folded-cascode-ota",
    anchor: "folded",
    code: "MP-02",
    label: "Mini project 02 · Cadence Lab 11",
    title: "Fully differential folded-cascode OTA",
    focus: "Differential amplification / common-mode feedback",
    description:
      "A fully differential OTA with behavioral and transistor-level common-mode feedback, loop stability, and closed-loop settling verification.",
    metrics: [
      ["Open-loop gain", "71.05 dB"],
      ["Open-loop GBW", "57.00 MHz"],
      ["Phase margin", "82.02°"],
      ["1% settling", "99.27 ns"],
    ],
    methods: ["gm/ID sizing", "CMFB", "Loop stability"],
    notes:
      "The gain, GBW, and phase margin describe the open-loop OTA with behavioral CMFB. The settling result belongs to the closed-loop test with transistor-level CMFB; the report documents both setups.",
    schematicAlt: "Fully differential folded-cascode OTA transistor-level schematic",
  },
];

export const challenges: Design[] = [
  {
    slug: "03-bandgap-reference",
    anchor: "bandgap",
    code: "DC-01",
    label: "Design challenge 01",
    title: "Self-biased sub-1 V bandgap reference",
    focus: "Precision reference / temperature compensation",
    description:
      "CTAT/PTAT synthesis, a transistor-level regulation loop, and a separately characterized implementation using PDK passive cells.",
    metrics: [
      ["Supply", "1.2 V"],
      ["PDK-passive VREF", "~0.8036 V"],
      ["PDK spread (p-p)", "2.4 mV"],
      ["Nominal supply current", "9.162 µA"],
    ],
    methods: ["CTAT / PTAT", "MOS corners", "Startup"],
    notes:
      "Featured values describe the PDK-passive implementation. The earlier ideal-passive version gives approximately 0.8016 V nominal, 2.5 mV global spread, and 65.7–78.5° phase margin. That stability sweep does not establish PDK-passive stability. MOS corners vary while BJT and passive models remain typical.",
    schematicAlt: "Self-biased sub-1 V bandgap reference transistor-level schematic",
  },
  {
    slug: "04-class-ab-op-amp",
    anchor: "class-ab",
    code: "DC-02",
    label: "Design challenge 02",
    title: "Monticelli rail-to-rail class-AB op amp",
    focus: "Rail-to-rail input / translinear-loop biasing",
    description:
      "Complementary input stages and a Monticelli bias network drive a class-AB output stage, verified through nominal stability and large-signal tests.",
    metrics: [
      ["Low-frequency loop gain²", "~88.9 dB"],
      ["Nominal GBW", "10.11 MHz"],
      ["Nominal phase margin", "60.58°"],
      ["Load", "10 kΩ / 20 pF"],
    ],
    methods: ["Class-AB bias", "Common-mode sweeps", "Load drive"],
    notes:
      "Exact GBW and phase margin come from run Interactive.184 at VCM = 1.25 V, TT / 27 °C, and Cc = 1.65 pF. ²Loop gain is from a separate captured plot. The common-mode sweep measures unity-gain frequency, not GBW. Full-range and PVT compliance remain unverified.",
    schematicAlt: "Complete Monticelli rail-to-rail class-AB op amp schematic",
  },
];

export const allDesigns: Design[] = [...miniProjects, ...challenges];

/** Featured design shown in the hero. */
export const heroDesign = miniProjects[1];
export const heroReadout: Metric[] = [
  ["71.05 dB", "Open-loop gain"],
  ["57.00 MHz", "Open-loop GBW"],
  ["82.02°", "Phase margin"],
];

export interface ResultView {
  tab: string;
  title: string;
  slug: string;
  image: string;
  alt: string;
  text: string;
  metrics: Metric[];
}

export const resultViews: ResultView[] = [
  {
    tab: "Miller OTA",
    title: "Gain and compensation",
    slug: "01-two-stage-miller-ota",
    image: "open-loop-gain.png",
    alt: "Miller OTA frequency response",
    text: "The simulated gain is within 0.05 dB of hand analysis. Compensation produces 75.23° phase margin with 6.126 MHz gain-bandwidth product.",
    metrics: [
      ["Simulated gain", "71.15 dB"],
      ["Hand-analysis gain", "71.20 dB"],
      ["Phase margin", "75.23°"],
    ],
  },
  {
    tab: "Folded-cascode OTA",
    title: "Closed-loop settling",
    slug: "02-folded-cascode-ota",
    image: "closed-loop-settling.png",
    alt: "Folded-cascode OTA closed-loop settling response",
    text: "The fully differential OTA operates with transistor-level CMFB and reaches the documented one-percent settling band in 99.27 ns.",
    metrics: [
      ["1% settling", "99.27 ns"],
      ["Closed-loop gain", "1.9969 V/V"],
      ["Differential swing", "1.198 Vpp"],
    ],
  },
  {
    tab: "Bandgap reference",
    title: "Temperature and MOS corners",
    slug: "03-bandgap-reference",
    image: "temperature-corners.png",
    alt: "Ideal-passive bandgap temperature and MOS-corner sweep",
    text: "The ideal-passive implementation spans approximately 799.44 to 801.94 mV across the displayed temperature and MOS-corner family. PDK-passive results are documented separately.",
    metrics: [
      ["Nominal reference", "~0.8016 V"],
      ["Global envelope", "~2.49 mV"],
      ["Temperature", "−40 to 125 °C"],
    ],
  },
  {
    tab: "Monticelli class-AB",
    title: "Nominal loop stability",
    slug: "04-class-ab-op-amp",
    image: "loop-gain.png",
    alt: "Class-AB loop gain and phase response",
    text: "The latest nominal record clears the 10 MHz GBW and 60° phase-margin targets. The plotted loop response is a separate archived snapshot.",
    metrics: [
      ["Final nominal GBW", "10.1083 MHz"],
      ["Final nominal PM", "60.5839°"],
      ["Input common mode", "1.25 V"],
    ],
  },
];

export type Flow = "Cadence" | "Xschem";

export interface Lab {
  flow: Flow;
  /** Original course lab number, retained as authored (gaps are intentional). */
  number: number;
  prelab?: boolean;
  title: string;
  topic: string;
  file: string;
}

export const labs: Lab[] = [
  { flow: "Cadence", number: 1, title: "LPF and MOSFET characterization", topic: "Devices", file: "01-lpf-and-mosfet-characterization.pdf" },
  { flow: "Cadence", number: 2, title: "gm/ID and common-source amplifier", topic: "Sizing", file: "02-gmid-and-common-source-amplifier.pdf" },
  { flow: "Cadence", number: 3, title: "Cascode amplifier for gain", topic: "Amplifiers", file: "03-cascode-for-gain.pdf" },
  { flow: "Cadence", number: 8, title: "Negative feedback", topic: "Feedback", file: "08-negative-feedback.pdf" },
  { flow: "Cadence", number: 10, title: "AC and transient noise analysis", topic: "Noise", file: "10-noise-analysis.pdf" },
  { flow: "Xschem", number: 0, prelab: true, title: "RLC resonance prelab", topic: "Fundamentals", file: "00-rlc-resonance-prelab.pdf" },
  { flow: "Xschem", number: 1, title: "MOS small-signal parameters", topic: "Devices", file: "01-mos-small-signal-parameters.pdf" },
  { flow: "Xschem", number: 2, title: "Gain linearization", topic: "Feedback", file: "02-gain-linearization.pdf" },
  { flow: "Xschem", number: 3, title: "Cascode amplifier for bandwidth", topic: "Amplifiers", file: "03-cascode-for-bandwidth.pdf" },
  { flow: "Xschem", number: 4, title: "Common-drain amplifier", topic: "Amplifiers", file: "04-common-drain-amplifier.pdf" },
  { flow: "Xschem", number: 5, title: "Current-mirror comparison", topic: "Biasing", file: "05-current-mirror-comparison.pdf" },
  { flow: "Xschem", number: 6, title: "Differential amplifier", topic: "Amplifiers", file: "06-differential-amplifier.pdf" },
  { flow: "Xschem", number: 7, title: "Five-transistor OTA", topic: "Amplifiers", file: "07-five-transistor-ota.pdf" },
];

export const flows: Array<"All" | Flow> = ["All", "Cadence", "Xschem"];
export const ALL_TOPICS = "All topics";
