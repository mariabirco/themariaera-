/*
  Layered cloud curves for the bottom of a section.
  The front path uses the next section's color, so the join
  reads as a soft horizon instead of a straight cut.
*/

import { useId } from "react";

const GOLD = "#C9A86A";
const BURGUNDY = "#9E1B32";

const variants = [
  {
    gold: "M0 86C150 36 270 128 450 84C640 38 760 22 940 70C1120 118 1260 42 1440 76L1440 200L0 200Z",
    veil: "M0 120C190 82 350 158 570 122C800 86 950 160 1170 120C1310 96 1380 134 1440 114L1440 200L0 200Z",
    front: "M0 154C210 124 370 178 580 150C800 120 980 182 1200 148C1320 128 1380 164 1440 146L1440 200L0 200Z",
  },
  {
    gold: "M0 68C230 122 390 32 640 74C890 116 1020 26 1240 68C1350 92 1400 50 1440 64L1440 200L0 200Z",
    veil: "M0 112C250 68 430 152 700 112C960 74 1100 148 1300 106C1370 90 1410 122 1440 104L1440 200L0 200Z",
    front: "M0 148C230 116 440 174 700 140C960 106 1140 178 1340 136L1440 130L1440 200L0 200Z",
  },
  {
    gold: "M0 98C110 46 220 134 390 90C560 46 680 32 840 78C1020 128 1140 38 1310 80C1380 102 1410 70 1440 84L1440 200L0 200Z",
    veil: "M0 126C170 94 320 164 530 128C750 92 890 156 1110 120C1280 94 1370 142 1440 118L1440 200L0 200Z",
    front: "M0 158C150 134 300 182 510 154C730 124 910 186 1130 152C1300 126 1380 168 1440 150L1440 200L0 200Z",
  },
  {
    gold: "M0 62C190 112 340 22 560 60C800 102 960 18 1180 62C1320 90 1390 38 1440 56L1440 200L0 200Z",
    veil: "M0 102C210 58 400 144 630 104C870 64 1040 146 1260 100C1350 80 1410 114 1440 96L1440 200L0 200Z",
    front: "M0 140C200 102 400 170 630 132C870 92 1060 172 1280 128C1370 108 1410 142 1440 124L1440 200L0 200Z",
  },
  {
    gold: "M0 74C170 28 320 124 530 80C750 34 890 22 1090 72C1270 116 1360 40 1440 68L1440 200L0 200Z",
    veil: "M0 110C230 152 420 68 660 112C910 156 1060 76 1260 116C1350 136 1410 100 1440 112L1440 200L0 200Z",
    front: "M0 148C190 116 360 178 580 144C820 108 1020 180 1240 140C1350 118 1410 158 1440 138L1440 200L0 200Z",
  },
];

export default function OrganicEdge({ fill = "#FAF7F2", variant = 0, tone = "light" }) {
  const rawId = useId().replace(/:/g, "");
  const shape = variants[Math.abs(variant) % variants.length];

  return (
    <svg
      className="organic-edge"
      data-tone={tone}
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={`edge-glow-${rawId}`} x="-8%" y="-50%" width="116%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <path
        d={shape.gold}
        fill={GOLD}
        filter={`url(#edge-glow-${rawId})`}
        className="edge-gold"
      />
      <path d={shape.veil} fill={BURGUNDY} className="edge-veil" />
      <path d={shape.front} fill={fill} />
      <rect x="0" y="186" width="1440" height="20" fill={fill} />
    </svg>
  );
}
