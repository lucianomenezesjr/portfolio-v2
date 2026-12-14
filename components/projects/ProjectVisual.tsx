import type { Project } from "../../lib/projects/types";

type Props = { cover: Project["cover"]; label: string; code: string };
const shared = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.1,
  vectorEffect: "non-scaling-stroke" as const,
};

function FraudVisual() {
  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-label="Wireframe conceitual de relações entre transações"
    >
      <g className="visual-grid" opacity=".34">
        <path
          d="M0 60H640M0 120H640M0 180H640M0 240H640M0 300H640M80 0V360M160 0V360M240 0V360M320 0V360M400 0V360M480 0V360M560 0V360"
          {...shared}
        />
      </g>
      <g className="visual-links" opacity=".78">
        <path
          d="M92 106L226 176L352 94L500 158L562 72M226 176L300 286L500 158L532 278M92 106L300 286"
          {...shared}
        />
        <path
          d="M226 176L352 94M300 286L532 278"
          strokeDasharray="5 7"
          {...shared}
        />
      </g>
      <g className="visual-nodes">
        <circle cx="92" cy="106" r="14" />
        <circle cx="226" cy="176" r="22" />
        <circle cx="352" cy="94" r="12" />
        <circle cx="500" cy="158" r="18" />
        <circle cx="562" cy="72" r="9" />
        <circle cx="300" cy="286" r="15" />
        <circle cx="532" cy="278" r="10" />
      </g>
      <g className="visual-markers" fill="currentColor">
        <circle cx="226" cy="176" r="4" />
        <circle cx="500" cy="158" r="3" />
      </g>
      <g className="visual-labels">
        <text x="24" y="32">
          RELATION GRAPH / 01
        </text>
        <text x="430" y="332">
          SIGNALS → EVIDENCE → PATHS
        </text>
      </g>
    </svg>
  );
}

function PlatformVisual() {
  return (
    <svg
      viewBox="0 0 420 220"
      role="img"
      aria-label="Wireframe conceitual de módulos conectados"
    >
      <g className="visual-grid" opacity=".28">
        <path
          d="M0 44H420M0 88H420M0 132H420M0 176H420M70 0V220M140 0V220M210 0V220M280 0V220M350 0V220"
          {...shared}
        />
      </g>
      <g className="visual-links" opacity=".8">
        <path d="M88 108H168M252 108H332M210 54V88M210 132V166" {...shared} />
      </g>
      <g className="visual-modules">
        <rect x="28" y="82" width="60" height="52" />
        <rect x="168" y="26" width="84" height="52" />
        <rect x="168" y="82" width="84" height="52" />
        <rect x="168" y="138" width="84" height="52" />
        <rect x="332" y="82" width="60" height="52" />
      </g>
      <g className="visual-labels">
        <text x="28" y="68">
          IDENTITY
        </text>
        <text x="171" y="112">
          PLATFORM
        </text>
        <text x="333" y="68">
          PUBLIC
        </text>
      </g>
    </svg>
  );
}

function FieldOpsVisual() {
  return (
    <svg
      viewBox="0 0 420 220"
      role="img"
      aria-label="Wireframe conceitual de camadas operacionais"
    >
      <g className="visual-grid" opacity=".28">
        <path
          d="M0 44H420M0 88H420M0 132H420M0 176H420M70 0V220M140 0V220M210 0V220M280 0V220M350 0V220"
          {...shared}
        />
      </g>
      <g className="visual-links" opacity=".8">
        <path
          d="M72 158L148 112L222 158L298 112L372 158M148 112V58M298 112V58"
          {...shared}
        />
      </g>
      <g className="visual-layers">
        <path d="M36 158L72 138L108 158L72 178Z" />
        <path d="M112 112L148 92L184 112L148 132Z" />
        <path d="M186 158L222 138L258 158L222 178Z" />
        <path d="M262 112L298 92L334 112L298 132Z" />
        <path d="M336 158L372 138L408 158L372 178Z" />
      </g>
      <g className="visual-labels">
        <text x="24" y="32">
          FIELD / API / REVIEW
        </text>
        <text x="286" y="204">
          FLOW LAYERS / 03
        </text>
      </g>
    </svg>
  );
}

export default function ProjectVisual({ cover, label, code }: Props) {
  return (
    <div className={`project-visual project-visual-${cover}`}>
      <div className="project-visual-meta">
        <span>{code}</span>
        {label && <span>{label}</span>}
      </div>
      {cover === "fraud" ? (
        <FraudVisual />
      ) : cover === "platform" ? (
        <PlatformVisual />
      ) : (
        <FieldOpsVisual />
      )}
    </div>
  );
}
