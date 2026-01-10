import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MockDB } from './MockDB';
import { TreeNode } from './TreeNode';
import { FlowChart } from './FlowChart';
import { DetailView } from './DetailView';
import { DetectionForm } from './DetectionForm';
import { initializeMockData } from './mockData';
import type { Detection, FormData } from './types';

export const C2Channel: React.FC = () => {
    const db = React.useMemo(() => new MockDB(), []);
    const [detections, setDetections] = useState<Detection[]>(() => db.load());
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [collapsedNodes, setCollapsedNodes] = useState<Set<string>>(new Set());
    const [showFlowView, setShowFlowView] = useState<boolean>(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [parentId, setParentId] = useState<string | null>(null);
    const [editId, setEditId] = useState<string | null>(null);

    // Form state
    const [formData, setFormData] = useState<FormData>({
        name: '',
        path_name: '',
        target: '',
        ip: '',
        machine_name: '',
        description: '',
        notes: '',
        status: 'open',
        severity: 'low',
        detectionType: 'other',
        evidence_commands: '',
        evidence_logs: '',
        evidence_files: '',
        evidence_domains: '',
    });

    const resetData = useCallback(() => {
        const newDetections = initializeMockData(db);
        setDetections(newDetections);
    }, [db]);

    useEffect(() => {
        if (detections.length === 0) {
            resetData();
        }
    }, [detections.length, resetData]);

    const toggleCollapse = (id: string) => {
        setCollapsedNodes((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const selectNode = (id: string) => {
        setSelectedId(id);
    };

    const openModal = (mode: 'create' | 'edit', contextId?: string) => {
        setModalMode(mode);
        setModalOpen(true);
        setFormData({
            name: '',
            path_name: '',
            target: '',
            ip: '',
            machine_name: '',
            description: '',
            notes: '',
            status: 'open',
            severity: 'low',
            detectionType: 'other',
            evidence_commands: '',
            evidence_logs: '',
            evidence_files: '',
            evidence_domains: '',
        });

        if (mode === 'create') {
            setParentId(contextId || null);
            setEditId(null);
        } else {
            const doc = db.findById(detections, contextId!);
            if (doc) {
                setEditId(contextId!);
                setParentId(null);
                setFormData({
                    name: doc.name,
                    path_name: doc.path_name,
                    target: doc.target,
                    ip: doc.ip,
                    machine_name: doc.machine_name,
                    description: doc.description || '',
                    notes: doc.notes || '',
                    status: doc.status,
                    severity: doc.severity,
                    detectionType: doc.detectionType,
                    evidence_commands: doc.evidence?.commands?.join('\n') || '',
                    evidence_logs: doc.evidence?.logs?.join('\n') || '',
                    evidence_files: doc.evidence?.files?.join('\n') || '',
                    evidence_domains: doc.evidence?.network?.domains?.join('\n') || '',
                });
            }
        }
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditId(null);
        setParentId(null);
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const split = (str: string) => str.split('\n').map((s) => s.trim()).filter((s) => s);

        const payload: Partial<Detection> = {
            name: formData.name,
            path_name: formData.path_name,
            target: formData.target,
            ip: formData.ip,
            machine_name: formData.machine_name,
            description: formData.description,
            notes: formData.notes,
            status: formData.status,
            severity: formData.severity,
            detectionType: formData.detectionType,
            timeline: new Date().toISOString(),
            evidence: {
                commands: split(formData.evidence_commands),
                logs: split(formData.evidence_logs),
                files: split(formData.evidence_files),
                network: { domains: split(formData.evidence_domains) },
            },
        };

        const updatedDetections = [...detections];
        if (editId) {
            db.update(updatedDetections, editId, payload);
            setSelectedId(editId);
        } else {
            db.create(updatedDetections, payload, parentId);
        }
        setDetections(updatedDetections);
        closeModal();
    };

    const deleteNode = (id: string) => {
        if (confirm('Warning: Deleting this node will recursively delete all its children. Continue?')) {
            const updatedDetections = [...detections];
            db.delete(updatedDetections, id);
            setDetections(updatedDetections);
            if (selectedId === id) {
                setSelectedId(null);
            }
        }
    };

    const selectedDoc = selectedId ? db.findById(detections, selectedId) : null;
    const roots = db.findRoots(detections);

    return (
        <div className="flex h-full max-h-[90vh] bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-slate-100 rounded-lg border border-white/10 overflow-hidden shadow-2xl">
            {/* Sidebar */}
            <div className="w-[420px] min-w-[320px] border-r border-white/10 flex flex-col bg-[#1e293b]/95 backdrop-blur-sm">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-black/30 to-black/10">
                    <div className="flex items-center gap-2">
                        <div className="text-xl">🛡️</div>
                        <h3 className="font-bold text-base tracking-tight">CyberOps C2</h3>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setShowFlowView((s) => !s)}
                            className="text-xs h-8 px-3 bg-white/5 border-white/20 hover:bg-white/10 hover:border-white/30"
                        >
                            {showFlowView ? 'Details View' : 'Flow Chart View'}
                        </Button>

                        <Button
                            size="sm"
                            onClick={() => openModal('create')}
                            className="text-xs h-8 px-3 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300"
                        >
                            + Root
                        </Button>
                    </div>
                </div>
                <ScrollArea className="flex-1 p-3">
                    {roots.length > 0 ? (
                        <div className="space-y-1">
                            {roots.map((root) => (
                                <TreeNode
                                    key={root._id}
                                    doc={root}
                                    detections={detections}
                                    db={db}
                                    collapsedNodes={collapsedNodes}
                                    selectedId={selectedId}
                                    onToggleCollapse={toggleCollapse}
                                    onSelectNode={selectNode}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500 py-12">
                            <div className="text-4xl mb-3 opacity-50">📋</div>
                            <p className="text-sm">No detections</p>
                            <p className="text-xs text-gray-600 mt-1">Click + Root to create</p>
                        </div>
                    )}
                </ScrollArea>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto p-2 bg-gradient-to-br from-[#0f172a]/50 to-transparent">
                {showFlowView ? (
                    <FlowChart
                        detections={detections}
                        db={db}
                        selectedId={selectedId}
                        onNodeSelect={selectNode}
                        onExitFlowView={() => setShowFlowView(false)}
                    />
                ) : selectedDoc ? (
                    <DetailView
                        selectedDoc={selectedDoc}
                        onAddChild={() => openModal('create', selectedDoc._id)}
                        onEdit={() => openModal('edit', selectedDoc._id)}
                        onDelete={() => deleteNode(selectedDoc._id)}
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500 py-20">
                        <div className="text-7xl mb-6 opacity-50 animate-pulse">🛡️</div>
                        <h2 className="text-2xl font-semibold mb-3 text-gray-400">No Detection Selected</h2>
                        <p className="text-gray-600 text-sm">Select a node from the tree to view details and forensic evidence.</p>
                        <div className="mt-6 flex gap-2 text-xs text-gray-700">
                            <span>💡</span>
                            <span>Tip: Click on any detection node to explore its details</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal */}
            <DetectionForm
                open={modalOpen}
                mode={modalMode}
                formData={formData}
                parentId={parentId}
                onOpenChange={setModalOpen}
                onFormChange={(data) => setFormData({ ...formData, ...data })}
                onSubmit={handleFormSubmit}
                onCancel={closeModal}
            />
        </div>
    );
};

