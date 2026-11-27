
<h1 align="center">Analog Circuit Studio</h1>

<p align="center">
  <strong>Designed and Developed by Shine</strong>
</p>

<p align="center">
  <img src="docs/assets/hero.svg" width="100%" alt="Analog Circuit Studio - simulation-driven labs and projects">
</p>

<p align="center">
  <img alt="Cadence Virtuoso" src="https://img.shields.io/badge/Cadence-Virtuoso-ef3340?style=flat-square">
  <img alt="Xschem" src="https://img.shields.io/badge/Xschem-ngspice-36c5f0?style=flat-square">
  <img alt="Focus" src="https://img.shields.io/badge/Focus-Analog%20IC%20Design-8b5cf6?style=flat-square">
  <img alt="Reports" src="https://img.shields.io/badge/Reports-17-16a34a?style=flat-square">
</p>

<p align="center">
  <a href="#featured-designs">Featured designs</a> ·
  <a href="#supporting-labs">Supporting labs</a> ·
  <a href="docs/results.md">Detailed results</a> ·
  <a href="#repository-layout">Layout</a> ·
  <a href="#run-the-website">Website</a>
</p>

---

## About

**From calculation to circuit.**

Analog Circuit Studio is a collection of transistor-level analog circuit designs and simulation-driven laboratory projects developed by **Shine**.

The repository brings together two OTA mini projects, two advanced design challenges, and thirteen supporting labs. The work spans MOS characterization, amplifiers, current mirrors, feedback, noise, stability, common-mode control, a self-biased sub-1 V bandgap reference, and a rail-to-rail class-AB op amp.

Each design follows the full engineering loop:

- gm/ID and small-signal hand design
- Transistor sizing and operating-point verification
- AC, transient, noise, stability, corner, and Monte Carlo simulation
- Quantitative comparison of analysis against simulation
- Complete technical documentation and reports

> **All headline values are simulation results, not silicon measurements.** They were source-checked against the linked reports, plots, or simulator logs; the simulations were not rerun for this repository.

## Featured designs

| # | Design | Architecture | Selected simulated results | Links |
|---|---|---|---|---|
| MP-01 | **Two-stage Miller OTA** | Differential first stage, common-source second stage, Miller compensation | 71.15 dB gain · 6.126 MHz GBW · 75.23° PM · 5.08 V/µs slew | [Page](designs/01-two-stage-miller-ota/) · [Report](designs/01-two-stage-miller-ota/report.pdf) |
| MP-02 | **Fully differential folded-cascode OTA** | Folded-cascode path with transistor-level CMFB | 71.05 dB gain · 57.00 MHz GBW · 82.02° PM · 99.27 ns settling | [Page](designs/02-folded-cascode-ota/) · [Report](designs/02-folded-cascode-ota/report.pdf) |
| DC-01 | **Self-biased sub-1 V bandgap reference** | PTAT/CTAT synthesis, transistor OTA, startup, PDK passives | ~0.8016 V, 2.5 mV spread (ideal passives); ~0.8036 V, 2.4 mV spread (PDK passives) | [Page](designs/03-bandgap-reference/) · [Report](designs/03-bandgap-reference/report.pdf) |
| DC-02 | **Rail-to-rail Monticelli class-AB op amp** | Complementary inputs, translinear-loop bias, class-AB output | 10.11 MHz GBW · 60.58° PM · ~88.9 dB loop gain (nominal) | [Page](designs/04-class-ab-op-amp/) · [Report](designs/04-class-ab-op-amp/report.pdf) |

The class-AB report is an evidence reconstruction from archived screenshots and simulator logs, scoped explicitly as preliminary nominal verification. Full analysis-vs-simulation tables and provenance are in [docs/results.md](docs/results.md).

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="designs/01-two-stage-miller-ota/figures/schematic.png">
        <img src="designs/01-two-stage-miller-ota/figures/schematic.png" alt="Two-stage Miller OTA schematic" width="100%">
      </a>
      <p align="center"><strong>MP-01</strong> · Miller OTA topology</p>
      <a href="designs/01-two-stage-miller-ota/figures/open-loop-gain.png">
        <img src="designs/01-two-stage-miller-ota/figures/open-loop-gain.png" alt="Miller OTA open-loop gain and phase" width="100%">
      </a>
      <p align="center"><em>Open-loop gain and phase</em></p>
    </td>
    <td width="50%" valign="top">
      <a href="designs/02-folded-cascode-ota/figures/schematic.png">
        <img src="designs/02-folded-cascode-ota/figures/schematic.png" alt="Folded-cascode OTA schematic" width="100%">
      </a>
      <p align="center"><strong>MP-02</strong> · Folded-cascode topology</p>
      <a href="designs/02-folded-cascode-ota/figures/closed-loop-settling.png">
        <img src="designs/02-folded-cascode-ota/figures/closed-loop-settling.png" alt="Folded-cascode OTA closed-loop settling" width="100%">
      </a>
      <p align="center"><em>Closed-loop settling</em></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="designs/03-bandgap-reference/figures/schematic.png">
        <img src="designs/03-bandgap-reference/figures/schematic.png" alt="Bandgap reference schematic" width="100%">
      </a>
      <p align="center"><strong>DC-01</strong> · Sub-1 V bandgap topology</p>
      <a href="designs/03-bandgap-reference/figures/temperature-corners.png">
        <img src="designs/03-bandgap-reference/figures/temperature-corners.png" alt="Bandgap reference over temperature and corners" width="100%">
      </a>
      <p align="center"><em>Temperature and MOS-corner response</em></p>
    </td>
    <td width="50%" valign="top">
      <a href="designs/04-class-ab-op-amp/figures/schematic.png">
        <img src="designs/04-class-ab-op-amp/figures/schematic.png" alt="Class-AB op amp schematic" width="100%">
      </a>
      <p align="center"><strong>DC-02</strong> · Monticelli class-AB topology</p>
      <a href="designs/04-class-ab-op-amp/figures/loop-gain.png">
        <img src="designs/04-class-ab-op-amp/figures/loop-gain.png" alt="Class-AB loop gain and phase" width="100%">
      </a>
      <p align="center"><em>Nominal loop gain and phase</em></p>
    </td>
  </tr>
</table>

## Supporting labs

Thirteen reports build the device-level and circuit-analysis foundations behind the featured designs. Original lab numbers are retained, so gaps are intentional. See the [lab index](labs/README.md) for descriptions.

| Cadence Virtuoso / Spectre | Xschem / ngspice |
|---|---|
| [Lab 1 - LPF and MOSFET characterization](labs/cadence/01-lpf-and-mosfet-characterization.pdf) | [Prelab - RLC resonance](labs/xschem/00-rlc-resonance-prelab.pdf) |
| [Lab 2 - gm/ID and common-source amplifier](labs/cadence/02-gmid-and-common-source-amplifier.pdf) | [Lab 1 - MOS small-signal parameters](labs/xschem/01-mos-small-signal-parameters.pdf) |
| [Lab 3 - Cascode amplifier for gain](labs/cadence/03-cascode-for-gain.pdf) | [Lab 2 - Gain linearization](labs/xschem/02-gain-linearization.pdf) |
| [Lab 8 - Negative feedback](labs/cadence/08-negative-feedback.pdf) | [Lab 3 - Cascode amplifier for bandwidth](labs/xschem/03-cascode-for-bandwidth.pdf) |
| [Lab 10 - Noise analysis](labs/cadence/10-noise-analysis.pdf) | [Lab 4 - Common-drain amplifier](labs/xschem/04-common-drain-amplifier.pdf) |
| | [Lab 5 - Current-mirror comparison](labs/xschem/05-current-mirror-comparison.pdf) |
| | [Lab 6 - Differential amplifier](labs/xschem/06-differential-amplifier.pdf) |
| | [Lab 7 - 5-transistor OTA](labs/xschem/07-five-transistor-ota.pdf) |

The two featured OTAs were Cadence Labs 9 and 11. The two current-mirror Monte Carlo datasets behind Lab 5 are in [data/current-mirror-monte-carlo](data/current-mirror-monte-carlo/), so the reported spread can be recomputed.

## Repository layout

```text
.
├── designs/                         # The four featured designs
│   ├── 01-two-stage-miller-ota/     # README.md · report.pdf · figures/
│   ├── 02-folded-cascode-ota/
│   ├── 03-bandgap-reference/
│   └── 04-class-ab-op-amp/          # also evidence/ (simulator run record)
├── labs/                            # Thirteen supporting lab reports
│   ├── cadence/
│   └── xschem/
├── data/current-mirror-monte-carlo/ # Raw 200-run CSVs + histograms
├── docs/
│   ├── results.md                   # Source-checked headline metrics
│   └── assets/hero.svg
├── site/                            # React + Vite website (builds from the folders above)
├── .github/workflows/deploy-site.yml
└── NOTICE.md
```

## Run the website

The `site/` folder is a static site that reads its PDFs and figures straight from `designs/` and `labs/`, so nothing is duplicated.

```sh
cd site
pnpm install
pnpm dev
```

See [site/README.md](site/README.md) for the structure and GitHub Pages deployment (works under any repository name).

## Scope and reproducibility

The reports contain the design equations, sizing decisions, operating-point checks, and simulation evidence available for each result. Foundry/PDK files, proprietary model decks, course handouts, copyrighted textbooks, temporary simulator state, and duplicate drafts are intentionally not redistributed.

The bandgap and class-AB reports are reconstructions that separate archived measurements from visually estimated plot values. Simulations were not rerun.

## Author

**SharanyaS**

Analog Circuit Design | Electronics and Communication Engineering

---

<p align="center">
  <strong>Analog Circuit Studio</strong><br>
  From calculation to circuit.
</p>

<p align="center">
  Designed and documented by <strong>SharanyaS</strong>
</p>
