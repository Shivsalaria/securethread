import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog as C2Dialog, DialogContent as C2DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { FormData as FormDataType } from './types';

interface DetectionFormProps {
    open: boolean;
    mode: 'create' | 'edit';
    formData: FormDataType;
    parentId: string | null;
    onOpenChange: (open: boolean) => void;
    onFormChange: (data: Partial<FormDataType>) => void;
    onSubmit: (e: React.FormEvent) => void;
    onCancel: () => void;
}

export const DetectionForm: React.FC<DetectionFormProps> = ({
    open,
    mode,
    formData,
    parentId,
    onOpenChange,
    onFormChange,
    onSubmit,
    onCancel,
}) => {
    return (
        <C2Dialog open={open} onOpenChange={onOpenChange}>
            <C2DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-[#1e293b] to-[#0f172a] border-white/10 text-slate-100 shadow-2xl">
                <DialogHeader className="pb-4 border-b border-white/10">
                    <DialogTitle className="text-2xl font-bold text-white">
                        {mode === 'create' ? (parentId ? '➕ Add Sub-Detection' : '➕ Create Root Incident') : '✏️ Edit Incident Details'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit} className="space-y-6 mt-6">
                    <div>
                        <Label className="text-sm font-semibold mb-2 block">Detection Name *</Label>
                        <Input
                            value={formData.name}
                            onChange={(e) => onFormChange({ name: e.target.value })}
                            placeholder="e.g. Cobalt Strike Beacon"
                            required
                            className="bg-[#0f172a] border-white/20 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <Label>MITRE Path</Label>
                            <Input
                                value={formData.path_name}
                                onChange={(e) => onFormChange({ path_name: e.target.value })}
                                placeholder="tactic/technique"
                                required
                                className="bg-[#0f172a] border-white/20"
                            />
                        </div>
                        <div>
                            <Label>Type</Label>
                            <Select value={formData.detectionType} onValueChange={(value: any) => onFormChange({ detectionType: value })}>
                                <SelectTrigger className="bg-[#0f172a] border-white/20">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="other">Other</SelectItem>
                                    <SelectItem value="c2_beacon">C2 Beacon</SelectItem>
                                    <SelectItem value="data_exfiltration">Data Exfiltration</SelectItem>
                                    <SelectItem value="lateral_movement">Lateral Movement</SelectItem>
                                    <SelectItem value="privilege_escalation">Privilege Escalation</SelectItem>
                                    <SelectItem value="persistence">Persistence</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label>Severity</Label>
                            <Select value={formData.severity} onValueChange={(value: any) => onFormChange({ severity: value })}>
                                <SelectTrigger className="bg-[#0f172a] border-white/20">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                    <SelectItem value="critical">Critical</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <Label>Target System</Label>
                            <Input
                                value={formData.target}
                                onChange={(e) => onFormChange({ target: e.target.value })}
                                placeholder="Hostname"
                                className="bg-[#0f172a] border-white/20"
                            />
                        </div>
                        <div>
                            <Label>IP Address</Label>
                            <Input
                                value={formData.ip}
                                onChange={(e) => onFormChange({ ip: e.target.value })}
                                placeholder="0.0.0.0"
                                className="bg-[#0f172a] border-white/20"
                            />
                        </div>
                        <div>
                            <Label>Machine ID</Label>
                            <Input
                                value={formData.machine_name}
                                onChange={(e) => onFormChange({ machine_name: e.target.value })}
                                placeholder="ID-001"
                                className="bg-[#0f172a] border-white/20"
                            />
                        </div>
                        <div>
                            <Label>Status</Label>
                            <Select value={formData.status} onValueChange={(value: any) => onFormChange({ status: value })}>
                                <SelectTrigger className="bg-[#0f172a] border-white/20">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="open">Open</SelectItem>
                                    <SelectItem value="investigating">Investigating</SelectItem>
                                    <SelectItem value="resolved">Resolved</SelectItem>
                                    <SelectItem value="closed">Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div>
                        <Label className="text-sm font-semibold mb-2 block">Description</Label>
                        <Textarea
                            value={formData.description}
                            onChange={(e) => onFormChange({ description: e.target.value })}
                            className="bg-[#0f172a] border-white/20 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                            rows={3}
                            placeholder="Detailed description of the detection..."
                        />
                    </div>

                    <div>
                        <Label className="text-sm font-semibold mb-2 text-yellow-400 flex items-center gap-2">
                            <span>📝</span>
                            Investigation Notes
                        </Label>
                        <Textarea
                            value={formData.notes}
                            onChange={(e) => onFormChange({ notes: e.target.value })}
                            placeholder="Internal analyst notes, hypotheses, or tracking info..."
                            className="bg-[#0f172a] border-yellow-500/30 focus:border-yellow-500/50 focus:ring-yellow-500/20"
                            rows={2}
                        />
                    </div>

                    <div className="bg-black/50 p-5 rounded-lg border border-white/10 shadow-lg">
                        <Label className="text-blue-400 mb-4 text-sm font-semibold flex items-center gap-2">
                            <span>🔍</span>
                            Evidence Data (One entry per line)
                        </Label>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div>
                                <Label className="text-xs">Commands Executed</Label>
                                <Textarea
                                    value={formData.evidence_commands}
                                    onChange={(e) => onFormChange({ evidence_commands: e.target.value })}
                                    placeholder="cmd.exe /c ..."
                                    className="bg-[#0f172a] border-white/20 font-mono text-xs"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <Label className="text-xs">Raw Logs</Label>
                                <Textarea
                                    value={formData.evidence_logs}
                                    onChange={(e) => onFormChange({ evidence_logs: e.target.value })}
                                    placeholder="Event ID 4688..."
                                    className="bg-[#0f172a] border-white/20 font-mono text-xs"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <Label className="text-xs">Files Touched</Label>
                                <Textarea
                                    value={formData.evidence_files}
                                    onChange={(e) => onFormChange({ evidence_files: e.target.value })}
                                    placeholder="C:\Windows\Temp\..."
                                    className="bg-[#0f172a] border-white/20 font-mono text-xs"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <Label className="text-xs">Network Domains/IPs</Label>
                                <Textarea
                                    value={formData.evidence_domains}
                                    onChange={(e) => onFormChange({ evidence_domains: e.target.value })}
                                    placeholder="malicious.com"
                                    className="bg-[#0f172a] border-white/20 font-mono text-xs"
                                    rows={3}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-6 border-t border-white/10">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onCancel}
                            className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300"
                        >
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300">
                            {mode === 'create' ? 'Create Detection' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </C2DialogContent>
        </C2Dialog>
    );
};

