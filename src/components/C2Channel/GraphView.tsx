import React, { useId, useMemo, useState, useRef, useCallback, useEffect } from 'react';
import { Network, Maximize2 } from 'lucide-react';
import { FontAwesomeIcon } from './FontAwesomeIcon';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { C2Node, C2Origin } from '@/redux/types/C2Framework';

interface GraphViewProps {
  origin: C2Origin;
  nodes: C2Node[];
  selectedOrigin: string | null;
}

// Layout: columns by depth, rows per sibling. Firewall on left.
const COLUMN_WIDTH = 280;
const ROW_HEIGHT = 220;
const FIREWALL_X = 60;
const NODE_WIDTH = 200;
const NODE_HEIGHT = 105;

const getOSIcon = (os: string) => {
  switch (os) {
    case 'Windows':
      return 'fab fa-windows';
    case 'Linux':
      return 'fab fa-linux';
    case 'macOS':
      return 'fab fa-apple';
    default:
      return 'fas fa-desktop';
  }
};

const getOSColor = (os: string) => {
  switch (os) {
    case 'Windows':
      return '#ffffff';
    case 'Linux':
      return '#ffffff';
    case 'macOS':
      return '#ffffff';
    default:
      return '#ffffff';
  }
};

const getParentId = (n: C2Node): string | undefined =>
  typeof n.parent === 'string' ? n.parent : (n.parent && typeof n.parent === 'object' && '_id' in n.parent ? (n.parent as { _id: string })._id : undefined);

const buildBezierPath = (x1: number, y1: number, x2: number, y2: number) => {
  const dx = x2 - x1;
  const midX = x1 + dx / 2;
  const controlY1 = y1;
  const controlY2 = y2;
  return `M ${x1} ${y1} C ${midX} ${controlY1} ${midX} ${controlY2} ${x2} ${y2}`;
};

const MIN_ZOOM = 0.3;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.1;

export const GraphView: React.FC<GraphViewProps> = ({ origin, nodes }) => {
  const [fullViewOpen, setFullViewOpen] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const fullViewRef = useRef<HTMLDivElement>(null);
  const mainCanvasRef = useRef<HTMLDivElement>(null);
  const mainId = useId().replace(/:/g, '');
  const fullId = useId().replace(/:/g, '');
  const hasNodes = nodes.length > 0;

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const target = e.target as Node;
      const inFullView = fullViewOpen && fullViewRef.current?.contains(target);
      const inMainCanvas = !fullViewOpen && mainCanvasRef.current?.contains(target);
      if (!inFullView && !inMainCanvas) return;
      e.preventDefault();
      e.stopPropagation();
      setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z - (e.deltaY > 0 ? ZOOM_STEP : -ZOOM_STEP))));
    };
    document.addEventListener('wheel', onWheel, { passive: false, capture: true });
    return () => document.removeEventListener('wheel', onWheel, { capture: true });
  }, [fullViewOpen]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  }, [pan]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: dragStart.current.panX + e.clientX - dragStart.current.x,
      y: dragStart.current.panY + e.clientY - dragStart.current.y,
    });
  }, [isDragging]);

  const handleMouseUp = useCallback(() => setIsDragging(false), []);
  const handleMouseLeave = useCallback(() => setIsDragging(false), []);

  const resetView = useCallback(() => {
    setPan({ x: 0, y: 0 });
    setZoom(1);
  }, []);

  useEffect(() => {
    if (fullViewOpen) resetView();
  }, [fullViewOpen, resetView]);

  const {
    positionedNodes,
    edges,
    svgWidth,
    svgHeight,
    firewallCenterY,
  } = useMemo(() => {
    if (!hasNodes) {
      return {
        positionedNodes: [] as Array<C2Node & { x: number; y: number }>,
        edges: [] as Array<{
          from: { x: number; y: number };
          to: { x: number; y: number };
          color: string;
          label?: string;
          isRoot?: boolean;
        }>,
        svgWidth: 800,
        svgHeight: 400,
        firewallCenterY: 200,
      };
    }

    const nodesByDepth: Record<number, C2Node[]> = {};
    nodes.forEach((n) => {
      if (!nodesByDepth[n.depth]) nodesByDepth[n.depth] = [];
      nodesByDepth[n.depth].push(n);
    });

    const depths = Object.keys(nodesByDepth)
      .map(Number)
      .sort((a, b) => a - b);

    // Order nodes at each depth by parent position so child appears just right of parent (minimal edge crossings)
    const orderedByDepth: C2Node[][] = [];
    const nodeIndexAtDepth: Record<string, number> = {};

    depths.forEach((depth, depthIndex) => {
      const atDepth = nodesByDepth[depth];
      let sorted: C2Node[];

      if (depthIndex === 0) {
        sorted = [...atDepth].sort((a, b) => (a.ip || a._id).localeCompare(b.ip || b._id));
      } else {
        sorted = [...atDepth].sort((a, b) => {
          const aParentId = getParentId(a);
          const bParentId = getParentId(b);
          const aParentIdx = aParentId != null ? (nodeIndexAtDepth[aParentId] ?? 9999) : 9999;
          const bParentIdx = bParentId != null ? (nodeIndexAtDepth[bParentId] ?? 9999) : 9999;
          if (aParentIdx !== bParentIdx) return aParentIdx - bParentIdx;
          return (a.ip || a._id).localeCompare(b.ip || b._id);
        });
      }

      sorted.forEach((n, i) => {
        nodeIndexAtDepth[n._id] = i;
      });
      orderedByDepth.push(sorted);
    });

    // Tree layout: each parent's children stacked vertically, parent's block aligned to avoid overlap
    const positioned: Array<C2Node & { x: number; y: number }> = [];
    const childrenByParent: Record<string, C2Node[]> = {};
    nodes.forEach((n) => {
      const pid = getParentId(n);
      if (!pid) return;
      if (!childrenByParent[pid]) childrenByParent[pid] = [];
      childrenByParent[pid].push(n);
    });

    const assignY = (depthIdx: number, startY: number, nodeList: C2Node[]): number => {
      let y = startY;
      nodeList.forEach((node) => {
        const children = childrenByParent[node._id] || [];
        const childCount = children.length;
        if (childCount === 0) {
          positioned.push({ ...node, x: FIREWALL_X + (depthIdx + 1) * COLUMN_WIDTH, y });
          y += ROW_HEIGHT;
        } else {
          const childStartY = y;
          const blockHeight = assignY(depthIdx + 1, childStartY, children);
          const parentY = childStartY + blockHeight / 2;
          positioned.push({ ...node, x: FIREWALL_X + (depthIdx + 1) * COLUMN_WIDTH, y: parentY });
          y += blockHeight;
        }
      });
      return y - startY;
    };

    const roots = orderedByDepth[0] || [];
    let cursorY = 140;
    roots.forEach((root) => {
      const children = childrenByParent[root._id] || [];
      if (children.length === 0) {
        positioned.push({ ...root, x: FIREWALL_X + COLUMN_WIDTH, y: cursorY });
        cursorY += ROW_HEIGHT;
      } else {
        const blockH = assignY(1, cursorY, children);
        const parentY = cursorY + blockH / 2;
        positioned.push({ ...root, x: FIREWALL_X + COLUMN_WIDTH, y: parentY });
        cursorY += blockH;
      }
    });

    // First-level nodes (depth 0) connect to firewall
    const firstLevelIds = new Set((orderedByDepth[0] || []).map((n) => n._id));
    const rootNodes = positioned.filter((n) => firstLevelIds.has(n._id));
    let firewallCY = 200;
    if (rootNodes.length > 0) {
      const minY = Math.min(...rootNodes.map((n) => n.y));
      const maxY = Math.max(...rootNodes.map((n) => n.y));
      firewallCY = (minY + maxY) / 2;
    }

    const posById: Record<string, { x: number; y: number }> = {};
    positioned.forEach((n) => {
      posById[n._id] = { x: n.x, y: n.y };
    });

    const edgeList: Array<{
      from: { x: number; y: number };
      to: { x: number; y: number };
      color: string;
      label?: string;
      isRoot?: boolean;
    }> = [];

    const handleOffset = NODE_WIDTH / 2 + 4;

    // From firewall to first-level nodes (→ left handle of node)
    rootNodes.forEach((node) => {
      edgeList.push({
        from: { x: FIREWALL_X + 28, y: firewallCY },
        to: { x: node.x - handleOffset, y: node.y },
        color: '#22c55e',
        label: 'root',
        isRoot: true,
      });
    });

    // Parent-child edges (right handle of parent → left handle of child)
    positioned.forEach((node) => {
      const parentId = getParentId(node);
      if (!parentId) return;
      const parentPos = posById[parentId];
      if (!parentPos) return;
      edgeList.push({
        from: { x: parentPos.x + handleOffset, y: parentPos.y },
        to: { x: node.x - handleOffset, y: node.y },
        color: '#a855f7',
        label: `→`,
        isRoot: false,
      });
    });

    const maxDepth = depths[depths.length - 1] ?? 0;
    const svgW = FIREWALL_X + (maxDepth + 2) * COLUMN_WIDTH;
    const svgH =
      (Math.max(...positioned.map((n) => n.y), firewallCY) || 400) + 200;

    return {
      positionedNodes: positioned,
      edges: edgeList,
      svgWidth: svgW,
      svgHeight: svgH,
      firewallCenterY: firewallCY,
    };
  }, [hasNodes, nodes, origin]);

  if (!hasNodes) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0a0f1e] min-h-0">
        <div className="text-center text-slate-400">
          <p className="text-sm">No nodes found for this origin</p>
        </div>
      </div>
    );
  }

  const renderGraphSvg = (idPrefix: string) => (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
      preserveAspectRatio="xMinYMin meet"
    >
      <defs>
        <filter id={`${idPrefix}-edgeGlow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern
          id={`${idPrefix}-grid`}
          x="0"
          y="0"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="1" fill="#334155" opacity="0.6" />
        </pattern>
        <marker
          id={`${idPrefix}-arrowRoot`}
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="#22d3ee" />
        </marker>
        <marker
          id={`${idPrefix}-arrowChild`}
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="#a78bfa" />
        </marker>
      </defs>

      <rect x="0" y="0" width={svgWidth} height={svgHeight} fill="#0a0f1e" />
      <rect
        x="0"
        y="0"
        width={svgWidth}
        height={svgHeight}
        fill={`url(#${idPrefix}-grid)`}
        opacity="0.7"
      />

      <g className="transition-opacity duration-300 hover:opacity-90">
        <foreignObject
          x={FIREWALL_X - 38}
          y={firewallCenterY - 28}
          width={56}
          height={56}
          style={{ overflow: 'visible' }}
        >
          <div className="w-14 h-14 rounded-xl border-2 border-cyan-500/90 flex items-center justify-center">
            <FontAwesomeIcon icon="fas fa-shield-alt" className="text-orange-400 text-2xl" />
          </div>
        </foreignObject>
      </g>

      {positionedNodes.map((node, nodeIdx) => {
        const osIcon = getOSIcon(node.os);
        const osColor = getOSColor(node.os);
        return (
          <g
            key={node._id}
            className="graph-node-animated"
            style={{ animationDelay: `${nodeIdx * 0.05}s` }}
          >
            <circle
              cx={node.x - NODE_WIDTH / 2 - 4}
              cy={node.y}
              r={4}
              fill="#1e293b"
              stroke="#06b6d4"
              strokeWidth={0.8}
            />
            <circle
              cx={node.x + NODE_WIDTH / 2 + 4}
              cy={node.y}
              r={4}
              fill="#1e293b"
              stroke="#06b6d4"
              strokeWidth={0.8}
            />
            <foreignObject
              x={node.x - NODE_WIDTH / 2}
              y={node.y - NODE_HEIGHT / 2}
              width={NODE_WIDTH}
              height={NODE_HEIGHT}
              style={{ overflow: 'visible' }}
            >
              <div
                className="graph-node-card rounded-md border border-cyan-500/30 bg-transparent backdrop-blur px-4 py-3 flex flex-col gap-1.5"
                style={{
                  width: NODE_WIDTH - 2,
                  minHeight: NODE_HEIGHT - 2,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.3), 0 0 0 1px rgba(6, 182, 212, 0.1)',
                }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${osColor}30` }}
                  >
                    <span style={{ color: osColor }}><FontAwesomeIcon icon={osIcon} className="text-4xl" /></span>
                  </div>
                  <span className="font-mono font-semibold text-slate-100 text-sm truncate">
                    {node.ip}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {node.channel && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      <Network size={10} />
                      {node.channel}
                    </span>
                  )}
                  {node.ttp && (
                    <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {node.ttp}
                    </span>
                  )}
                  {node.framework?.name && (
                    <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {node.framework?.name}
                    </span>
                  )}
                </div>
              </div>
            </foreignObject>
          </g>
        );
      })}

      {edges.map((edge, idx) => {
        const midX = (edge.from.x + edge.to.x) / 2;
        const midY = (edge.from.y + edge.to.y) / 2;
        const edgeColor = edge.isRoot ? '#22d3ee' : '#a78bfa';
        return (
          <g key={idx} filter={`url(#${idPrefix}-edgeGlow)`}>
            <path
              className="graph-edge-animated"
              d={buildBezierPath(
                edge.from.x,
                edge.from.y,
                edge.to.x,
                edge.to.y,
              )}
              fill="none"
              stroke={edgeColor}
              strokeWidth={0.8}
              markerEnd={edge.isRoot ? `url(#${idPrefix}-arrowRoot)` : `url(#${idPrefix}-arrowChild)`}
              opacity={1}
            />
            {edge.label && (
              <text
                x={midX}
                y={midY - 10}
                textAnchor="middle"
                fontSize={10}
                fill={edgeColor}
                fontFamily="system-ui, sans-serif"
                fontWeight={600}
              >
                {edge.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );

  return (
    <div className="flex-1 w-full h-full min-h-[600px] bg-[#0a0f1e] relative">
      <button
        onClick={() => setFullViewOpen(true)}
        className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/30 transition-all"
        title="Full view"
      >
        <Maximize2 className="h-5 w-5" />
      </button>
      <div
        ref={mainCanvasRef}
        className="w-full h-full overflow-hidden select-none"
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className="origin-center w-full h-full"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          {renderGraphSvg(mainId)}
        </div>
      </div>

      <Dialog open={fullViewOpen} onOpenChange={setFullViewOpen}>
        <DialogContent className="max-w-[95vw] w-[95vw] h-[95vh] max-h-[95vh] bg-[#0a0f1e] border-cyan-500/30 p-0 overflow-hidden [&>button]:bg-slate-800 [&>button]:text-cyan-400 [&>button]:border [&>button]:border-cyan-500/50 [&>button]:rounded-lg">
          <DialogHeader className="absolute top-4 left-4 z-20 flex-row items-center gap-3">
            <DialogTitle className="text-cyan-400 text-lg">Graph View - Full Screen</DialogTitle>
            <span className="text-xs text-slate-500">Drag to pan • Scroll to zoom</span>
            <button
              onClick={resetView}
              className="ml-2 px-3 py-1 rounded bg-slate-700/80 text-cyan-400 text-xs hover:bg-slate-600 transition-colors"
            >
              Reset view
            </button>
          </DialogHeader>
          <div
            ref={fullViewRef}
            className="w-full h-full pt-16 pb-4 px-4 overflow-hidden select-none"
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="origin-center w-full h-full"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              {renderGraphSvg(fullId)}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
