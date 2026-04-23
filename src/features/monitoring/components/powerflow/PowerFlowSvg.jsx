import { VIEWBOX, ELDC_TITLE } from "./layout";
import { PowerNode } from "./PowerNode";
import { FlowParticle } from "./FlowParticle";

export function PowerFlowSvg({ nodes, edges }) {
  return (
    <svg
      viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full"
      role="img"
      aria-label="Real-time power flow diagram: sources on the left feeding the central dispatch center and out to loads on the right"
    >
      <defs>
        <filter id="pf-grayscale">
          <feColorMatrix
            type="matrix"
            values="0.3333 0.3333 0.3333 0 0
                    0.3333 0.3333 0.3333 0 0
                    0.3333 0.3333 0.3333 0 0
                    0      0      0      1 0"
          />
        </filter>
      </defs>

      {/* Rails (base layer). */}
      <g>
        {edges.map((edge) => (
          <path
            key={edge.id}
            d={edge.d}
            stroke={edge.lineColor}
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity={edge.status === "offline" ? 0.55 : 0.95}
          />
        ))}
      </g>

      {/* Particles on top of the rails. */}
      <g>
        {edges.map((edge) => (
          <FlowParticle key={`p-${edge.id}`} edge={edge} />
        ))}
      </g>

      {/* Node illustrations. */}
      <g>
        {nodes.map((node) => (
          <PowerNode key={node.key} node={node} />
        ))}
      </g>

      {/* Source labels (right of icon). */}
      <g>
        {nodes.filter((n) => n.kind === "source").map((node) => (
          <SourceLabel key={`sl-${node.key}`} node={node} />
        ))}
      </g>

      {/* Load labels. */}
      <g>
        {nodes.filter((n) => n.kind === "load").map((node) => (
          <LoadLabel key={`ll-${node.key}`} node={node} />
        ))}
      </g>

      <EldcTitle />
    </svg>
  );
}

function SourceLabel({ node }) {
  const warningTint = node.status === "warning" ? "#c2410c" : "#111827";
  return (
    <g>
      <text
        x={node.labelX}
        y={node.labelY}
        fontSize="18"
        fontWeight="700"
        fontFamily="'Bricolage Grotesque', 'Segoe UI', sans-serif"
        fill={warningTint}
      >
        {node.label}
      </text>
      <text
        x={node.labelX}
        y={node.labelY + 26}
        fontSize="18"
        fontFamily="'Segoe UI', sans-serif"
        fill="#1f2937"
      >
        {node.kw.toFixed(1)} KW
      </text>
    </g>
  );
}

function LoadLabel({ node }) {
  return (
    <g>
      <text
        x={node.valueLabelX}
        y={node.valueLabelY}
        fontSize="15"
        fontFamily="'Segoe UI', sans-serif"
        fill="#475569"
      >
        Total Load
      </text>
      <text
        x={node.valueLabelX}
        y={node.valueLabelY + 26}
        fontSize="22"
        fontWeight="700"
        fontFamily="'Bricolage Grotesque', 'Segoe UI', sans-serif"
        fill="#059669"
      >
        {node.kw.toFixed(1)}
        <tspan fontSize="15" fontWeight="600" fill="#059669"> kW</tspan>
      </text>
      <text
        x={node.captionX}
        y={node.captionY}
        fontSize="17"
        fontWeight="700"
        fontFamily="'Bricolage Grotesque', 'Segoe UI', sans-serif"
        fill="#059669"
      >
        Loads
      </text>
    </g>
  );
}

function EldcTitle() {
  return (
    <g>
      <text
        x={ELDC_TITLE.centerX}
        y={ELDC_TITLE.titleY}
        textAnchor="middle"
        fontSize="20"
        fontWeight="700"
        fontFamily="'Bricolage Grotesque', 'Segoe UI', sans-serif"
        fill="#101828"
      >
        ELDC
      </text>
      <text
        x={ELDC_TITLE.centerX}
        y={ELDC_TITLE.subY}
        textAnchor="middle"
        fontSize="15"
        fontFamily="'Segoe UI', sans-serif"
        fill="#586578"
      >
        (Economic Load Dispatch Center)
      </text>
    </g>
  );
}
