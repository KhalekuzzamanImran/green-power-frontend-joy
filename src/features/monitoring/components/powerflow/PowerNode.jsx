// Renders each node as an <image> pulling the real Figma SVG export from
// /public/assets/monitoring/powerflow/. The SVG's natural size is preserved via
// preserveAspectRatio so the illustration fills its node box without distorting.

const ICONS = {
  pv:         "/assets/monitoring/powerflow/pv.svg",
  bess:       "/assets/monitoring/powerflow/bess.svg",
  grid:       "/assets/monitoring/powerflow/grid.svg",
  generator:  "/assets/monitoring/powerflow/generator.svg",
  eldc:       "/assets/monitoring/powerflow/eldc.svg",
  loadTop:    "/assets/monitoring/powerflow/load.svg",
  loadBottom: "/assets/monitoring/powerflow/load.svg",
};

export function PowerNode({ node }) {
  const href = ICONS[node.key];
  if (!href) return null;

  const grayscale = node.status === "offline";

  return (
    <g
      opacity={grayscale ? 0.55 : 1}
      filter={grayscale ? "url(#pf-grayscale)" : undefined}
    >
      <image
        href={href}
        x={node.x}
        y={node.y}
        width={node.width}
        height={node.height}
        preserveAspectRatio="xMidYMid meet"
      />
    </g>
  );
}
