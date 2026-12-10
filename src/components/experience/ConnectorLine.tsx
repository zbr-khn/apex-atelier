import type { PanelPlacement } from '../../config/services';

interface ConnectorLineProps {
  anchorX: number;
  anchorY: number;
  visible: boolean;
  placement: PanelPlacement;
  containerWidth: number;
  containerHeight: number;
}

export function ConnectorLine({
  anchorX,
  anchorY,
  visible,
  placement,
  containerWidth,
  containerHeight,
}: ConnectorLineProps) {
  if (!visible || containerWidth < 768) return null;

  // Target panel edge anchor in screen pixels
  const isLeftPanel = placement === 'left';
  const targetX = isLeftPanel
    ? Math.min(430, containerWidth * 0.34)
    : Math.max(containerWidth - 430, containerWidth * 0.66);
  const targetY = containerHeight * 0.44;

  // Crisp 45-degree technical elbow line
  const midX = isLeftPanel
    ? anchorX - Math.min(60, Math.abs(anchorX - targetX) * 0.35)
    : anchorX + Math.min(60, Math.abs(targetX - anchorX) * 0.35);

  const pathD = `M ${anchorX.toFixed(1)} ${anchorY.toFixed(1)} L ${midX.toFixed(1)} ${targetY.toFixed(1)} L ${targetX.toFixed(1)} ${targetY.toFixed(1)}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      width={containerWidth}
      height={containerHeight}
    >
      <path
        d={pathD}
        fill="none"
        stroke="rgba(201, 169, 110, 0.65)"
        strokeWidth="1"
        strokeDasharray="1000"
        strokeDashoffset="0"
        style={{
          transition: 'opacity 300ms cubic-bezier(0.23, 1, 0.32, 1)',
        }}
      />
      <circle
        cx={anchorX}
        cy={anchorY}
        r="3.5"
        fill="#c9a96e"
      />
      <circle
        cx={targetX}
        cy={targetY}
        r="2.5"
        fill="#f4f4f2"
      />
    </svg>
  );
}
