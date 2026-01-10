import React from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Detection } from './types';

interface DetailViewProps {
    selectedDoc: Detection;
    onAddChild: () => void;
    onEdit: () => void;
    onDelete: () => void;
}

const getSeverityColor = (severity: string) => {
    const colors = {
        critical: 'bg-red-500/15 text-red-400 border-red-500/30',
        high: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
        medium: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
        low: 'bg-green-500/15 text-green-400 border-green-500/30',
    };
    return colors[severity as keyof typeof colors] || colors.low;
};

export const DetailView: React.FC<DetailViewProps> = ({ selectedDoc, onAddChild, onEdit, onDelete }) => {
    return (
        <>
            <div className="mb-6 border-b border-white/10 pb-5">
                <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className={`px-3 py-1.5 rounded-md text-xs font-bold border uppercase tracking-wide ${getSeverityColor(selectedDoc.severity)}`}>
                                {selectedDoc.severity}
                            </span>
                            <span className="px-3 py-1.5 rounded-md text-xs bg-slate-800/80 text-slate-200 border border-slate-700/50 capitalize">
                                {selectedDoc.status}
                            </span>
                            {selectedDoc.level > 0 && (
                                <span className="px-3 py-1.5 rounded-md text-xs bg-slate-800/80 text-slate-400 border border-slate-700/50">
                                    Level {selectedDoc.level}
                                </span>
                            )}
                            <span className="px-3 py-1.5 rounded-md text-xs bg-slate-800/80 text-blue-400 border border-slate-700/50 capitalize">
                                {selectedDoc.detectionType.replace(/_/g, ' ')}
                            </span>
                        </div>
                        <h1 className="text-3xl font-bold mb-3 text-white">{selectedDoc.name}</h1>
                        <p className="text-slate-300 leading-relaxed">{selectedDoc.description || 'No description provided.'}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                        <Button
                            size="sm"
                            onClick={onAddChild}
                            className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300"
                        >
                            + Child
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={onEdit}
                            className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300"
                        >
                            Edit
                        </Button>
                        <Button
                            size="sm"
                            variant="destructive"
                            onClick={onDelete}
                            className="bg-red-500 hover:bg-red-500/30 border border-red-500 text-white"
                        >
                            Delete
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/5 p-5 rounded-lg border border-white/10 shadow-lg backdrop-blur-sm hover:bg-white/7 transition-colors">
                    <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">Context</div>
                    <div className="space-y-2.5">
                        <div className="text-sm">
                            <span className="text-gray-400 font-medium">Target:</span>
                            <span className="ml-2 text-slate-200 font-mono">{selectedDoc.target || 'N/A'}</span>
                        </div>
                        <div className="text-sm">
                            <span className="text-gray-400 font-medium">IP:</span>
                            <span className="ml-2 text-slate-200 font-mono">{selectedDoc.ip || 'N/A'}</span>
                        </div>
                        <div className="text-sm">
                            <span className="text-gray-400 font-medium">Host:</span>
                            <span className="ml-2 text-slate-200 font-mono">{selectedDoc.machine_name || 'N/A'}</span>
                        </div>
                    </div>
                </div>
                <div className="bg-white/5 p-5 rounded-lg border border-white/10 shadow-lg backdrop-blur-sm hover:bg-white/7 transition-colors">
                    <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">Classification</div>
                    <div className="space-y-2.5">
                        <div className="text-sm">
                            <span className="text-gray-400 font-medium">Type:</span>
                            <span className="ml-2 text-slate-200 capitalize">{selectedDoc.detectionType.replace(/_/g, ' ')}</span>
                        </div>
                        <div className="text-sm">
                            <span className="text-gray-400 font-medium">Path:</span>
                            <span className="ml-2 text-slate-200 font-mono text-xs break-all">{selectedDoc.path_name}</span>
                        </div>
                    </div>
                </div>
                <div className="bg-white/5 p-5 rounded-lg border border-white/10 shadow-lg backdrop-blur-sm hover:bg-white/7 transition-colors">
                    <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">Timing</div>
                    <div className="space-y-2.5">
                        <div className="text-sm">
                            <span className="text-gray-400 font-medium">Detected:</span>
                            <div className="mt-1 text-slate-200 text-xs">
                                {selectedDoc.timeline ? new Date(selectedDoc.timeline).toLocaleString() : 'Unknown'}
                            </div>
                        </div>
                        <div className="text-sm">
                            <span className="text-gray-400 font-medium">Updated:</span>
                            <div className="mt-1 text-slate-200 text-xs">{new Date(selectedDoc.updatedAt).toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </div>

            {selectedDoc.notes && (
                <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-500/5 border-l-4 border-yellow-500/70 p-5 rounded-lg mb-6 shadow-lg">
                    <div className="text-xs text-yellow-400 mb-3 uppercase font-bold tracking-wider flex items-center gap-2">
                        <span>📝</span>
                        Investigation Notes
                    </div>
                    <div className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">{selectedDoc.notes}</div>
                </div>
            )}

            <div className="mb-4">
                <h3 className="text-xl font-bold mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                    <span>🔍</span>
                    Forensic Evidence
                </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-[#0a0a0f] p-4 rounded-lg border border-gray-800/50 shadow-lg">
                    <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold flex items-center gap-2">
                        <span className="text-green-400">⚡</span>
                        Executed Commands
                    </div>
                    <ScrollArea className="h-40">
                        {selectedDoc.evidence?.commands && selectedDoc.evidence.commands.length > 0 ? (
                            <div className="space-y-1.5">
                                {selectedDoc.evidence.commands.map((cmd, i) => (
                                    <div
                                        key={i}
                                        className="text-xs font-mono text-green-400/90 py-2 px-3 bg-black/30 rounded border-b border-gray-900/50 hover:bg-black/50 transition-colors"
                                    >
                                        <span className="text-blue-400/80 mr-2 select-none">$</span>
                                        <span className="break-all">{cmd}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-gray-600 text-xs italic py-8 text-center">No commands recorded.</div>
                        )}
                    </ScrollArea>
                </div>
                <div className="bg-[#0a0a0f] p-4 rounded-lg border border-gray-800/50 shadow-lg">
                    <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold flex items-center gap-2">
                        <span className="text-cyan-400">📋</span>
                        Raw Logs
                    </div>
                    <ScrollArea className="h-40">
                        {selectedDoc.evidence?.logs && selectedDoc.evidence.logs.length > 0 ? (
                            <div className="space-y-1.5">
                                {selectedDoc.evidence.logs.map((log, i) => (
                                    <div
                                        key={i}
                                        className="text-xs font-mono text-cyan-400/90 py-2 px-3 bg-black/30 rounded border-b border-gray-900/50 hover:bg-black/50 transition-colors"
                                    >
                                        <span className="text-blue-400/80 mr-2 select-none">LOG</span>
                                        <span className="break-all">{log}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-gray-600 text-xs italic py-8 text-center">No logs recorded.</div>
                        )}
                    </ScrollArea>
                </div>
                <div className="bg-[#0a0a0f] p-4 rounded-lg border border-gray-800/50 shadow-lg">
                    <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold flex items-center gap-2">
                        <span className="text-orange-400">📁</span>
                        File Artifacts
                    </div>
                    <ScrollArea className="h-40">
                        {selectedDoc.evidence?.files && selectedDoc.evidence.files.length > 0 ? (
                            <div className="space-y-1.5">
                                {selectedDoc.evidence.files.map((file, i) => (
                                    <div
                                        key={i}
                                        className="text-xs font-mono text-orange-400/90 py-2 px-3 bg-black/30 rounded border-b border-gray-900/50 hover:bg-black/50 transition-colors break-all"
                                    >
                                        {file}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-gray-600 text-xs italic py-8 text-center">No files recorded.</div>
                        )}
                    </ScrollArea>
                </div>
                <div className="bg-[#0a0a0f] p-4 rounded-lg border border-gray-800/50 shadow-lg">
                    <div className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold flex items-center gap-2">
                        <span className="text-purple-400">🌐</span>
                        Network Activity
                    </div>
                    <ScrollArea className="h-40">
                        {selectedDoc.evidence?.network?.domains && selectedDoc.evidence.network.domains.length > 0 ? (
                            <div className="space-y-1.5">
                                {selectedDoc.evidence.network.domains.map((domain, i) => (
                                    <div
                                        key={i}
                                        className="text-xs font-mono text-purple-400/90 py-2 px-3 bg-black/30 rounded border-b border-gray-900/50 hover:bg-black/50 transition-colors break-all"
                                    >
                                        {domain}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-gray-600 text-xs italic py-8 text-center">No network activity recorded.</div>
                        )}
                    </ScrollArea>
                </div>
            </div>
        </>
    );
};

