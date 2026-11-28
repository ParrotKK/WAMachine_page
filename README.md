# WAMachine: Rethinking World–Action Models through State Continuity

Stateful inference for closed-loop World–Action Models. Manuscript dated November 19, 2026.

[Project page](https://wamachine.likun.tech/) · [Paper](assets/paper/wamachine.pdf) · [Code](https://github.com/RSIScience/WAMachine)

## Overview

World Action Models repeatedly compute closely related states across replanning, iterative denoising, and Transformer execution. This training-free framework preserves, adapts, and checks inference state so useful computation can continue as the control loop evolves.

![Conventional WAM inference compared with adaptive intermediate-state inference](assets/images/execution-comparison.webp)

## Method

The method reuses state at three scopes:

1. **Trajectory Remapping** carries a denoised endpoint and direction into the next closed-loop replan.
2. **Observation Rebinding** computes a bounded anticipatory prefix during action execution, then checks and rebinds it to the real observation.
3. **Residual Rescaling** adapts retained layer residuals and refreshes them when probe checks fail.

## Results

Evaluated on Cosmos Policy, Fast-WAM-IDM, and Motus with LIBERO and RoboTwin 2.0:

| Metric | Result |
| --- | ---: |
| Observation-to-action speedup | **1.47–3.05×** |
| GPU inference speedup per replan | **2.23–3.27×** |
| Native task success retained | **96.69–99.54%** |

Speedups are measured against Native on matched 200-episode subsets. Task-success retention uses the large-sample evaluation reported in the paper.

## Resources

- [Full manuscript](assets/paper/wamachine.pdf)
- [Implementation](https://github.com/RSIScience/WAMachine)
- [Efficiency results](data/efficiency.csv)
- [Ablation results](data/ablation.csv)

## Citation

```bibtex
@misc{liu2026wamachine,
  title  = {{WAMachine}: Rethinking World--Action Models through State Continuity},
  author = {Liu, Zhinan and Han, Haozhi and Zhang, Ruge and Wang, Sa and
            Zhang, Yunquan and Chen, Yifeng and Ma, Teng and Liu, Zheng and
            Ma, Tao and Cao, Ting and Liu, Yunxin and Li, Kun},
  year   = {2026},
  month  = nov,
  note   = {Manuscript}
}
```

## Contact

Correspondence: [likun@air.tsinghua.edu.cn](mailto:likun@air.tsinghua.edu.cn)
