# Mini Project 02 - Fully Differential Folded-Cascode OTA

Extends the gm/ID methodology to a fully differential folded-cascode OTA, first with behavioral common-mode feedback (CMFB) and then with a transistor-level sensing and error-amplifier loop. Originally Cadence Lab 11.

**[Open the full PDF report](report.pdf)**

## Open-loop OTA with behavioral CMFB

| Metric | Hand analysis | Simulation |
|---|---:|---:|
| DC differential gain | 70.15 dB | 71.05 dB |
| Bandwidth | 18.65 kHz | 15.97 kHz |
| UGF | 59.97 MHz | 56.84 MHz |
| GBW | 59.97 MHz | 57.00 MHz |
| Phase margin | 90.02 degrees | 82.02 degrees |

## Closed-loop operation with transistor-level CMFB

| Metric | Simulation |
|---|---:|
| Common-mode-loop GBW | 11.46 MHz |
| Common-mode-loop phase margin | 85.54 degrees |
| Differential-loop GBW | 7.977 MHz |
| Differential-loop phase margin | 88.97 degrees |
| 1% settling time | 99.27 ns |
| Closed-loop differential gain | 1.9969 V/V |
| Differential output swing | 1.198 Vpp |

## Design and verification flow

1. Size the folded-cascode signal path and bias network using gm/ID targets.
2. Verify the open-loop differential response with behavioral CMFB.
3. Design the common-mode sensing circuit and transistor-level error amplifier.
4. Evaluate the differential and common-mode loops independently with stability analysis.
5. Verify closed-loop gain, settling, common-mode recovery, and differential output swing.

## Figures

| Transistor-level schematic | Open-loop gain |
|:---:|:---:|
| <img src="figures/schematic.png" alt="Folded-cascode OTA schematic"> | <img src="figures/open-loop-gain.png" alt="Folded-cascode OTA open-loop gain"> |

**Closed-loop settling response**

![Folded-cascode OTA settling response](figures/closed-loop-settling.png)

## Verification scope

The report documents both differential-mode and common-mode-loop behavior and compares the available hand calculations with transistor-level simulations. All results are simulated for the documented models and conditions; they are not measured silicon data.
