import React, { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { C2Node, C2Origin } from '@/redux/types/C2Framework';

interface GraphViewProps {
  origin: C2Origin;
  nodes: C2Node[];
  selectedOrigin: string | null;
}

const NODE_WIDTH = 340;
const NODE_HEIGHT = 200;
const LEVEL_SPACING = 450;
const NODE_VERTICAL_SPACING = 220;
const ORIGIN_X = 80;

const getOSIcon = (os: string) => {
  const icons: Record<string, string> = {
    Windows: '🪟',
    Linux: '🐧',
    macOS: '🍎',
  };
  return icons[os] || '💻';
};

export const GraphView: React.FC<GraphViewProps> = ({ origin, nodes, selectedOrigin }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) {
      if (svgRef.current) {
        svgRef.current.innerHTML = '';
      }
      return;
    }

    const svg = svgRef.current;
    svg.innerHTML = '';

    // Calculate SVG dimensions based on nodes
    const maxDepth = Math.max(...nodes.map(n => n.depth));
    const nodesAtMaxDepth = nodes.filter(n => n.depth === maxDepth).length;
    const svgWidth = Math.max(3000, ORIGIN_X + (maxDepth + 1) * LEVEL_SPACING + 200);
    const svgHeight = Math.max(1000, 100 + Math.max(1, nodesAtMaxDepth) * NODE_VERTICAL_SPACING + 200);

    svg.setAttribute('width', String(svgWidth));
    svg.setAttribute('height', String(svgHeight));
    svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);

    // Create defs for markers and gradients
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const arrowId = `arrow-${origin.originIp.replace(/\./g, '-')}`;
    const gradientId = `edgeGradient-${origin.originIp.replace(/\./g, '-')}`;

    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    marker.setAttribute('id', arrowId);
    marker.setAttribute('markerWidth', '12');
    marker.setAttribute('markerHeight', '12');
    marker.setAttribute('refX', '10');
    marker.setAttribute('refY', '6');
    marker.setAttribute('orient', 'auto');

    const arrowPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    arrowPath.setAttribute('d', 'M0,0 L0,12 L12,6 z');
    arrowPath.setAttribute('fill', '#22d3ee');
    marker.appendChild(arrowPath);
    defs.appendChild(marker);

    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', gradientId);
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '0%');

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('style', 'stop-color:#22d3ee;stop-opacity:0.4');
    gradient.appendChild(stop1);

    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('style', 'stop-color:#0284c7;stop-opacity:0.8');
    gradient.appendChild(stop2);
    defs.appendChild(gradient);

    svg.appendChild(defs);

    // Group nodes by depth
    const nodesByDepth: Record<number, C2Node[]> = {};
    nodes.forEach((node) => {
      if (!nodesByDepth[node.depth]) nodesByDepth[node.depth] = [];
      nodesByDepth[node.depth].push(node);
    });

    // Calculate positions without mutating Redux state objects
    const nodePositions: Map<string, { x: number; y: number }> = new Map();
    nodes.forEach((node) => {
      const siblings = nodesByDepth[node.depth] || [];
      const siblingIndex = siblings.indexOf(node);

      const x = ORIGIN_X + node.depth * LEVEL_SPACING;
      const y = 100 + siblingIndex * NODE_VERTICAL_SPACING;

      nodePositions.set(node._id, { x, y });
    });

    // Draw edges first (so they appear behind nodes)
    nodes.forEach((node) => {
      if (node.parent) {
        const parentPosition = nodePositions.get(node.parent);
        const nodePosition = nodePositions.get(node._id);
        
        if (parentPosition && nodePosition) {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', String(parentPosition.x + NODE_WIDTH));
          line.setAttribute('y1', String(parentPosition.y + NODE_HEIGHT / 2));
          line.setAttribute('x2', String(nodePosition.x));
          line.setAttribute('y2', String(nodePosition.y + NODE_HEIGHT / 2));
          line.setAttribute('class', 'edge');
          line.setAttribute('stroke-width', '2');
          line.setAttribute('opacity', '0.7');
          line.setAttribute('marker-end', `url(#${arrowId})`);
          line.setAttribute('stroke', `url(#${gradientId})`);

          const firstG = svg.querySelector('g');
          if (firstG) {
            svg.insertBefore(line, firstG);
          } else {
            svg.appendChild(line);
          }
        }
      }
    });

    // Draw nodes
    nodes.forEach((node) => {
      const position = nodePositions.get(node._id);
      if (!position) return;

      const { x, y } = position;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(NODE_WIDTH));
      rect.setAttribute('height', String(NODE_HEIGHT));
      rect.setAttribute('rx', '12');
      rect.setAttribute('class', 'node');
      rect.setAttribute('fill', 'rgba(15, 23, 42, 0.95)');
      rect.setAttribute('stroke', '#22d3ee');
      rect.setAttribute('stroke-width', '2');
      rect.setAttribute('filter', 'drop-shadow(0 4px 20px rgba(34, 211, 238, 0.2))');
      g.appendChild(rect);

      // Title text with proper styling
      const titleText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      titleText.setAttribute('x', String(x + 16));
      titleText.setAttribute('y', String(y + 32));
      titleText.setAttribute('font-size', '14');
      titleText.setAttribute('font-weight', '700');
      titleText.setAttribute('fill', '#22d3ee');
      titleText.setAttribute('font-family', 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif');
      
      const titleTspan1 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      titleTspan1.setAttribute('fill', '#22d3ee');
      titleTspan1.textContent = '• ';
      titleText.appendChild(titleTspan1);
      
      const titleTspan2 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      titleTspan2.setAttribute('fill', '#22d3ee');
      titleTspan2.textContent = `${node.framework.beaconName} – `;
      titleText.appendChild(titleTspan2);
      
      const titleTspan3 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      titleTspan3.setAttribute('fill', '#0ea5e9');
      titleTspan3.textContent = node.ip;
      titleText.appendChild(titleTspan3);
      
      g.appendChild(titleText);

      // Meta information texts
      const metaTexts = [
        { y: y + 60, content: `${getOSIcon(node.os)} OS: ${node.os}` },
        { y: y + 82, content: `📡 Channel: ${node.channel}` },
        { y: y + 106, content: `🎯 TTP: ${node.ttp}` },
        { y: y + 130, content: `📋 Sub: ${node.subttp || 'N/A'}` },
        { y: y + 154, content: `📊 Depth: ${node.depth}` },
      ];

      metaTexts.forEach(({ y: textY, content }) => {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', String(x + 16));
        text.setAttribute('y', String(textY));
        text.setAttribute('font-size', '11');
        text.setAttribute('font-weight', '500');
        text.setAttribute('fill', '#94a3b8');
        text.setAttribute('font-family', 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif');
        text.textContent = content;
        g.appendChild(text);
      });

      svg.appendChild(g);
    });
  }, [origin, nodes, selectedOrigin]);

  if (nodes.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0a0f1e] min-h-0">
        <div className="text-center text-slate-500">
          <p className="text-sm">No nodes found for this origin</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1 w-full h-full">
      <div ref={containerRef} className="relative w-full h-full min-h-[600px] bg-[#0a0f1e]">
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 20% 30%, rgba(34, 211, 238, 0.03), transparent 40%),
              radial-gradient(circle at 80% 70%, rgba(2, 132, 199, 0.03), transparent 40%),
              repeating-linear-gradient(0deg, rgba(255,255,255,0.02), rgba(255,255,255,0.02) 1px, transparent 1px, transparent 50px),
              repeating-linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.02) 1px, transparent 1px, transparent 50px)
            `,
          }}
        />
        <svg
          ref={svgRef}
          className="origin-svg absolute top-0 left-0"
          width="3000"
          height="1000"
          viewBox="0 0 3000 1000"
          preserveAspectRatio="xMinYMin meet"
          style={{
            minWidth: '100%',
            minHeight: '100%',
          }}
        />
      </div>
    </ScrollArea>
  );
};

