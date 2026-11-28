window.WAMACHINE_DATA = {
  "source": "WAMachine manuscript, November 19, 2026 (assets/paper/wamachine.pdf)",
  "efficiency": {
    "cosmos": {
      "label": "Cosmos Policy",
      "benchmark": "LIBERO",
      "subset": "200 episodes · 40 tasks",
      "gpuSpeedup": 2.36,
      "o2aSpeedup": 1.47,
      "rows": [
        [
          "Native",
          284.29,
          1.0,
          636.77,
          1.0,
          98.0
        ],
        [
          "RTI-DP",
          59.14,
          4.81,
          399.15,
          1.6,
          68.5
        ],
        [
          "RTC",
          1024.53,
          0.28,
          2203.99,
          0.29,
          98.0
        ],
        [
          "VLA-Cache",
          461.48,
          0.62,
          813.54,
          0.78,
          98.0
        ],
        [
          "BAC",
          205.53,
          1.38,
          564.98,
          1.13,
          97.5
        ],
        [
          "DiCache",
          167.32,
          1.7,
          528.22,
          1.21,
          95.0
        ],
        [
          "C³ache",
          139.67,
          2.04,
          495.98,
          1.28,
          96.0
        ],
        [
          "WAMachine",
          120.29,
          2.36,
          434.64,
          1.47,
          96.0
        ]
      ]
    },
    "fastwam": {
      "label": "Fast-WAM-IDM",
      "benchmark": "LIBERO",
      "subset": "200 episodes · 40 tasks",
      "gpuSpeedup": 3.27,
      "o2aSpeedup": 3.05,
      "rows": [
        [
          "Native",
          367.49,
          1,
          416.64,
          1,
          98.0
        ],
        [
          "RTI-DP",
          269.27,
          1.36,
          306.64,
          1.36,
          63.0
        ],
        [
          "RTC",
          729.27,
          0.5,
          1959.68,
          0.21,
          82.0
        ],
        [
          "VLA-Cache",
          636.89,
          0.58,
          714.84,
          0.58,
          96.5
        ],
        [
          "BAC",
          276.12,
          1.33,
          324.39,
          1.28,
          99.0
        ],
        [
          "DiCache",
          237.87,
          1.54,
          286.23,
          1.46,
          95.5
        ],
        [
          "C³ache",
          233.21,
          1.58,
          281.07,
          1.48,
          96.5
        ],
        [
          "WAMachine",
          112.52,
          3.27,
          136.42,
          3.05,
          97.0
        ]
      ]
    },
    "motus": {
      "label": "Motus",
      "benchmark": "RoboTwin 2.0 · Clean",
      "subset": "200 episodes · 50 tasks",
      "gpuSpeedup": 2.23,
      "o2aSpeedup": 2.59,
      "rows": [
        [
          "Native",
          1455.69,
          1,
          2343.14,
          1,
          84.0
        ],
        [
          "RTI-DP",
          153.07,
          9.51,
          688.37,
          3.4,
          8.5
        ],
        [
          "RTC",
          5639.22,
          0.26,
          12683.43,
          0.18,
          82.0
        ],
        [
          "VLA-Cache",
          1525.04,
          0.95,
          2539.52,
          0.92,
          86.5
        ],
        [
          "BAC",
          973.63,
          1.5,
          1894.1,
          1.24,
          82.0
        ],
        [
          "DiCache",
          1010.67,
          1.44,
          1898.56,
          1.23,
          82.0
        ],
        [
          "C³ache",
          856.78,
          1.7,
          1754.34,
          1.34,
          82.0
        ],
        [
          "WAMachine",
          652.26,
          2.23,
          906.38,
          2.59,
          82.0
        ]
      ]
    }
  },
  "largeSample": [
    {
      "model": "Cosmos Policy",
      "benchmark": "LIBERO",
      "episodes": 6000,
      "native": 98.05,
      "wamachine": 97.02,
      "retention": 98.95,
      "suites": {
        "Spatial": [
          97.4,
          97.0
        ],
        "Object": [
          99.6,
          99.13
        ],
        "Goal": [
          97.67,
          96.47
        ],
        "Long": [
          97.53,
          95.47
        ]
      }
    },
    {
      "model": "Fast-WAM-IDM",
      "benchmark": "LIBERO",
      "episodes": 6000,
      "native": 98.6,
      "wamachine": 98.15,
      "retention": 99.54,
      "suites": {
        "Spatial": [
          99.27,
          98.8
        ],
        "Object": [
          99.67,
          98.87
        ],
        "Goal": [
          98.47,
          98.0
        ],
        "Long": [
          97.0,
          96.93
        ]
      }
    },
    {
      "model": "Motus",
      "benchmark": "RoboTwin 2.0",
      "episodes": 2000,
      "native": 86.1,
      "wamachine": 83.25,
      "retention": 96.69,
      "suites": {
        "Clean": [
          86.5,
          84.3
        ],
        "Randomized": [
          85.7,
          82.2
        ]
      }
    }
  ],
  "ablation": [
    [
      "Native",
      false,
      false,
      false,
      415.19,
      470.96,
      97.5
    ],
    [
      "WAMachine",
      true,
      true,
      true,
      114.75,
      144.75,
      98.0
    ],
    [
      "w/o Trajectory Remapping",
      false,
      true,
      true,
      188.02,
      177.2,
      97.0
    ],
    [
      "w/o Observation Rebinding",
      true,
      false,
      true,
      108.45,
      165.62,
      95.5
    ],
    [
      "w/o Residual Rescaling",
      true,
      true,
      false,
      188.99,
      205.45,
      99.0
    ]
  ]
};
