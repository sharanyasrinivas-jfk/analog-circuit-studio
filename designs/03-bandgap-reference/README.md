# Design Challenge 01 - Self-Biased Sub-1 V Bandgap Reference

A self-biased reference of about 0.8 V from a 1.2 V supply, built by combining a BJT CTAT voltage with a scaled PTAT delta-VBE term. A transistor-level OTA regulates the core, and resistor values are tuned iteratively for temperature flatness and reference level.

**[Open the full PDF report](report.pdf)**

## Results

| Metric | Part 2: ideal passives | Part 3: PDK passives |
|---|---:|---:|
| Supply voltage | 1.2 V | 1.2 V |
| Nominal reference voltage | ~0.8016 V | ~0.8036 V |
| Nominal supply current | ~6.303 uA | ~9.162 uA |
| Global temperature/corner spread | ~2.5 mV p-p | ~2.4 mV p-p |
| Temperature sweep | -40 to 125 degrees C | -40 to 125 degrees C |
| Phase margin across sweep | ~65.7 to 78.5 degrees | not established |
| Compensation capacitor | 10 pF | MIM capacitor |
| Final resistors | - | R2 = 91.4 kohm, R3 = 627 kohm, R4 = 407 kohm (RNpoly) |

## Design flow

1. Extract the BJT CTAT slope and calculate the PTAT delta-VBE term.
2. Estimate the resistor ratios required for a sub-1 V reference.
3. Size the current mirrors and OTA with mismatch and headroom in mind.
4. Replace the behavioral amplifier with the transistor-level OTA.
5. Tune PTAT/CTAT balance and the nominal reference level.
6. Verify the available MOS-process/temperature sweep, loop stability, and supply-ramp startup.

## Figures

| Schematic | Part 3 PDK-passive operating point |
|:---:|:---:|
| <img src="figures/schematic.png" alt="Bandgap reference schematic"> | <img src="figures/pdk-operating-point.png" alt="Bandgap schematic with annotated operating point"> |

**Part 2: reference over temperature and corners**

![Bandgap reference across temperature and corners](figures/temperature-corners.png)

**Part 2: stability across corners**

![Bandgap phase margin across evaluated corners](figures/stability-corners.png)

**Part 2: supply-ramp startup**

![Bandgap startup response during supply ramp](figures/startup-transient.png)

## Verification scope

The Part 2 plot spans about 799.4 to 801.9 mV across the displayed temperature/corner sweep, or about 2.5 mV peak-to-peak. The Part 3 spread of 2.4 mV is the reported, corrected result and was not independently recomputed from the archived screenshots. The stability sweep applies to Part 2 only.

The process-corner setup varies the MOS models while the BJT and passive models remain at TT, so these results document the evaluated setup rather than a full all-device PVT qualification. All values are simulated, not measured silicon data.
