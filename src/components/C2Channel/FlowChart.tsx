import React, { useMemo, useEffect } from 'react';
import { ReactFlow, Background, Controls, MiniMap, type Node, type Edge, useNodesState, useEdgesState, Position } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { Detection } from './types';
import type { MockDB } from './MockDB';

interface FlowChartProps {
    detections: Detection[];
    db: MockDB;
    selectedId: string | null;
    onNodeSelect: (id: string) => void;
    onExitFlowView: () => void;
}

const treeColors = [
    { border: '#3b82f6', glow: 'rgba(59, 130, 246, 0.4)', edge: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' }, // Blue
    { border: '#10b981', glow: 'rgba(16, 185, 129, 0.4)', edge: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' }, // Emerald
    { border: '#f59e0b', glow: 'rgba(245, 158, 11, 0.4)', edge: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' }, // Amber
    { border: '#ec4899', glow: 'rgba(236, 72, 153, 0.4)', edge: '#ec4899', bg: 'rgba(236, 72, 153, 0.1)' }, // Pink
    { border: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.4)', edge: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.1)' }, // Purple
    { border: '#06b6d4', glow: 'rgba(6, 182, 212, 0.4)', edge: '#06b6d4', bg: 'rgba(6, 182, 212, 0.1)' }, // Cyan
    { border: '#ef4444', glow: 'rgba(239, 68, 68, 0.4)', edge: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' }, // Red
];

const getOSIcon = (machineName: string) => {
    const name = machineName.toLowerCase();
    if (name.includes('dc') || name.includes('server') || name.includes('web') || name.includes('git')) {
        return '🖥️';
    } else if (name.includes('cloud') || name.includes('aws') || name.includes('s3') || name.includes('ec2')) {
        return '☁️';
    } else {
        return '💻';
    }
};

export const FlowChart: React.FC<FlowChartProps> = ({ detections, db, selectedId, onNodeSelect, onExitFlowView }) => {
    const initialFlowData = useMemo(() => {
        const nodes: Node[] = [];
        const edges: Edge[] = [];

        // Build tree structure
        const childrenMap = new Map<string, Detection[]>();
        const nodeToRoot = new Map<string, string>();

        // Group children by parent
        for (const d of detections) {
            if (d.parent) {
                const children = childrenMap.get(d.parent) || [];
                children.push(d);
                childrenMap.set(d.parent, children);
            }
        }

        // Get root nodes
        const rootNodes = detections.filter((d) => d.isRoot);

        // Assign root to each node (for coloring)
        const assignRoot = (nodeId: string, rootId: string) => {
            nodeToRoot.set(nodeId, rootId);
            const children = childrenMap.get(nodeId) || [];
            children.forEach((c) => assignRoot(c._id, rootId));
        };
        rootNodes.forEach((root) => assignRoot(root._id, root._id));

        // Map root ID to color index
        const rootColorMap = new Map<string, number>();
        rootNodes.forEach((root, idx) => {
            rootColorMap.set(root._id, idx % treeColors.length);
        });

        const nodeWidth = 220;
        const nodeHeight = 90;
        const horizontalGap = 280;
        const verticalGap = 40;

        // Calculate subtree height recursively
        const getSubtreeHeight = (nodeId: string): number => {
            const children = childrenMap.get(nodeId) || [];
            if (children.length === 0) return nodeHeight;

            let totalHeight = 0;
            children.forEach((child, idx) => {
                totalHeight += getSubtreeHeight(child._id);
                if (idx < children.length - 1) totalHeight += verticalGap;
            });
            return Math.max(nodeHeight, totalHeight);
        };

        // Position nodes
        const nodePositions = new Map<string, { x: number; y: number }>();

        const positionSubtree = (nodeId: string, x: number, centerY: number) => {
            nodePositions.set(nodeId, { x, y: centerY - nodeHeight / 2 });

            const children = childrenMap.get(nodeId) || [];
            if (children.length === 0) return;

            // Calculate total height needed for children
            let totalChildrenHeight = 0;
            const childHeights: number[] = [];
            children.forEach((child, idx) => {
                const h = getSubtreeHeight(child._id);
                childHeights.push(h);
                totalChildrenHeight += h;
                if (idx < children.length - 1) totalChildrenHeight += verticalGap;
            });

            // Position children centered vertically to the right of parent
            let childY = centerY - totalChildrenHeight / 2;
            children.forEach((child, idx) => {
                const childCenterY = childY + childHeights[idx] / 2;
                positionSubtree(child._id, x + horizontalGap, childCenterY);
                childY += childHeights[idx] + verticalGap;
            });
        };

        // Position all trees stacked vertically
        let treeStartY = 100;
        const treeGap = 100;

        rootNodes.forEach((root) => {
            const treeHeight = getSubtreeHeight(root._id);
            const treeCenterY = treeStartY + treeHeight / 2;
            positionSubtree(root._id, 100, treeCenterY);
            treeStartY += treeHeight + treeGap;
        });

        // Create nodes with calculated positions and tree-based colors
        for (const d of detections) {
            const pos = nodePositions.get(d._id);
            if (!pos) continue;

            const rootId = nodeToRoot.get(d._id) || d._id;
            const colorIdx = rootColorMap.get(rootId) || 0;
            const colorTheme = treeColors[colorIdx];

            // Level indicator
            const levelLabel = d.isRoot ? '🌳 ROOT' : `→ Level ${d.level}`;
            const levelBadgeColor = d.isRoot ? '#22c55e' : colorTheme.border;

            // Determine handle positions
            const hasParent = !!d.parent;
            const hasChildren = (childrenMap.get(d._id) || []).length > 0;

            let sourcePosition: Position = Position.Right;
            let targetPosition: Position = Position.Left;

            if (hasParent) {
                targetPosition = Position.Left;
            }
            if (hasChildren) {
                sourcePosition = Position.Right;
            }

            nodes.push({
                id: d._id,
                position: pos,
                sourcePosition,
                targetPosition,
                type: d.isRoot ? 'input' : 'default',
                data: {
                    label: (
                        <div
                            className="rounded-xl border-2 px-4 py-3 cursor-pointer hover:scale-105 transition-all duration-200"
                            style={{
                                borderColor: colorTheme.border,
                                boxShadow: `0 4px 25px ${colorTheme.glow}, inset 0 1px 0 rgba(255,255,255,0.1)`,
                                background: `linear-gradient(135deg, #1a1f2e 0%, #0f1419 100%)`,
                                width: nodeWidth,
                            }}
                            onClick={() => {
                                onNodeSelect(d._id);
                                onExitFlowView();
                            }}
                        >
                            {/* Level Badge */}
                            <div
                                className="absolute -top-3 left-3 px-2 py-0.5 rounded-full text-[9px] font-bold"
                                style={{
                                    backgroundColor: levelBadgeColor,
                                    color: '#fff',
                                    boxShadow: `0 2px 8px ${colorTheme.glow}`,
                                }}
                            >
                                {levelLabel}
                            </div>

                            <div className="flex items-start gap-3 mt-1">
                                <div className="text-2xl">{getOSIcon(d.machine_name)}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="font-bold text-sm text-white truncate">{d.name}</div>
                                    <div className="text-[10px] mt-1 font-mono" style={{ color: colorTheme.border }}>
                                        {d.ip || 'N/A'} @ {d.machine_name || 'Unknown'}
                                    </div>
                                </div>
                            </div>

                            {/* Severity indicator */}
                            <div className="mt-2 flex items-center gap-2">
                                <div
                                    className="w-2 h-2 rounded-full"
                                    style={{
                                        backgroundColor:
                                            d.severity === 'critical'
                                                ? '#ef4444'
                                                : d.severity === 'high'
                                                  ? '#f97316'
                                                  : d.severity === 'medium'
                                                    ? '#eab308'
                                                    : '#22c55e',
                                    }}
                                />
                                <span className="text-[9px] text-slate-400 uppercase">{d.severity}</span>
                            </div>
                        </div>
                    ),
                },
                style: { border: 'none', background: 'transparent', padding: 0 },
            });
        }

        // Create edges
        for (const d of detections) {
            if (d.parent) {
                const rootId = nodeToRoot.get(d._id) || d._id;
                const colorIdx = rootColorMap.get(rootId) || 0;
                const colorTheme = treeColors[colorIdx];

                edges.push({
                    id: `${d.parent}->${d._id}`,
                    source: d.parent,
                    target: d._id,
                    type: 'smoothstep',
                    animated: false,
                    style: { stroke: colorTheme.edge, strokeWidth: 2, strokeDasharray: '5,5' },
                    markerEnd: { type: 'arrowclosed' as any, color: colorTheme.edge },
                });
            }
        }

        return { flowNodes: nodes, flowEdges: edges };
    }, [detections, onNodeSelect, onExitFlowView]);

    // Manage nodes and edges state for dragging
    const [nodes, setNodes, onNodesChange] = useNodesState(initialFlowData.flowNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialFlowData.flowEdges);

    // Update nodes/edges when detections change
    useEffect(() => {
        setNodes(initialFlowData.flowNodes);
        setEdges(initialFlowData.flowEdges);
    }, [initialFlowData.flowNodes, initialFlowData.flowEdges, setNodes, setEdges]);

    return (
        <div className="h-[calc(100vh)] rounded-md border border-white/10 overflow-hidden bg-black/20">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodesDraggable={true}
                nodesConnectable={false}
                elementsSelectable={true}
                fitView
                className="bg-transparent"
                attributionPosition="bottom-left"
                defaultEdgeOptions={{
                    type: 'smoothstep',
                    animated: false,
                    style: { strokeWidth: 2 },
                }}
            >
                <Background gap={16} size={1} color="#1f2937" />
                <MiniMap pannable zoomable nodeStrokeColor="#94a3b8" nodeColor="#111827" />
                <Controls />
            </ReactFlow>
        </div>
    );
};

