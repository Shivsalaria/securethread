import React from 'react';
import type { Detection } from './types';
import { MockDB } from './MockDB';

interface TreeNodeProps {
    doc: Detection;
    detections: Detection[];
    db: MockDB;
    collapsedNodes: Set<string>;
    selectedId: string | null;
    onToggleCollapse: (id: string) => void;
    onSelectNode: (id: string) => void;
}

export const TreeNode: React.FC<TreeNodeProps> = ({
    doc,
    detections,
    db,
    collapsedNodes,
    selectedId,
    onToggleCollapse,
    onSelectNode,
}) => {
    const children = db.findChildren(detections, doc._id);
    const hasChildren = children.length > 0;
    const isCollapsed = collapsedNodes.has(doc._id);
    const isSelected = selectedId === doc._id;

    let color = '#94a3b8';
    if (doc.severity === 'critical') color = '#ef4444';
    else if (doc.severity === 'high') color = '#f97316';
    else if (doc.severity === 'medium') color = '#eab308';
    else if (doc.severity === 'low') color = '#22c55e';

    return (
        <div className="mb-0.5">
            <div
                className={`group flex items-center px-3 py-2.5 rounded-md cursor-pointer transition-all duration-150 ${
                    isSelected
                        ? 'bg-blue-500/20 border border-blue-500/50 shadow-md shadow-blue-500/10'
                        : 'hover:bg-white/5 hover:border-white/10 border border-transparent'
                }`}
                onClick={() => onSelectNode(doc._id)}
            >
                {hasChildren && (
                    <button
                        className="w-6 h-6 mr-2 flex items-center justify-center text-xs rounded hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleCollapse(doc._id);
                        }}
                    >
                        {isCollapsed ? '▶' : '▼'}
                    </button>
                )}
                {!hasChildren && <div className="w-6 mr-2" />}
                <div
                    className="w-2.5 h-2.5 rounded-full mr-3 flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}40` }}
                />
                <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate text-slate-200 group-hover:text-white">{doc.name}</div>
                    <div className="text-xs text-gray-500 flex gap-2 mt-0.5">
                        <span className="font-mono">{doc.ip || 'N/A'}</span>
                        <span className="text-gray-600">•</span>
                        <span className="capitalize">{doc.detectionType.replace(/_/g, ' ')}</span>
                        {doc.level > 0 && (
                            <>
                                <span className="text-gray-600">•</span>
                                <span>L{doc.level}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>
            {hasChildren && !isCollapsed && (
                <div className="ml-6 mt-0.5 border-l-2 border-gray-700/50 pl-3 space-y-0.5">
                    {children.map((child) => (
                        <TreeNode
                            key={child._id}
                            doc={child}
                            detections={detections}
                            db={db}
                            collapsedNodes={collapsedNodes}
                            selectedId={selectedId}
                            onToggleCollapse={onToggleCollapse}
                            onSelectNode={onSelectNode}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

