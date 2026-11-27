# Current-Mirror Monte Carlo Data

Raw output-current samples for the simple vs. wide-swing cascode current-mirror comparison in [Xschem Lab 5](../../labs/xschem/05-current-mirror-comparison.pdf). Original simulator values are preserved in amperes; sample indices and microampere columns are added for convenience.

| Dataset | Samples | Mean | Population std. dev. | Population CV |
|---|---:|---:|---:|---:|
| [simple-current-mirror.csv](simple-current-mirror.csv) | 200 | 20.118 uA | 0.423 uA | 2.10% |
| [wide-swing-current-mirror.csv](wide-swing-current-mirror.csv) | 200 | 20.025 uA | 0.394 uA | 1.97% |

Statistics were recomputed directly from these samples with the population standard deviation, sigma = sqrt(sum((x - mean)^2) / N), and CV = 100 * sigma / mean.

| Simple current mirror | Wide-swing cascode current mirror |
|:---:|:---:|
| <img src="figures/simple-mirror-histogram.png" alt="Simple current-mirror Monte Carlo histogram"> | <img src="figures/wide-swing-mirror-histogram.png" alt="Wide-swing cascode current-mirror Monte Carlo histogram"> |

## Recompute

```python
import csv, statistics as st

for name in ("simple-current-mirror", "wide-swing-current-mirror"):
    x = [float(r["current_uA"]) for r in csv.DictReader(open(f"{name}.csv"))]
    mean, sigma = st.mean(x), st.pstdev(x)
    print(f"{name}: n={len(x)} mean={mean:.3f} uA sigma={sigma:.3f} uA CV={100*sigma/mean:.2f}%")
```
