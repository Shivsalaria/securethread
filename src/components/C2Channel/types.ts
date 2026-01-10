export interface Detection {
    _id: string;
    name: string;
    path_name: string;
    target: string;
    ip: string;
    machine_name: string;
    description?: string;
    notes?: string;
    status: 'open' | 'investigating' | 'resolved' | 'closed';
    severity: 'low' | 'medium' | 'high' | 'critical';
    detectionType: 'c2_beacon' | 'data_exfiltration' | 'lateral_movement' | 'privilege_escalation' | 'persistence' | 'other';
    timeline?: string;
    createdAt: string;
    updatedAt: string;
    level: number;
    path: string;
    isRoot: boolean;
    parent: string | null;
    evidence?: {
        commands?: string[];
        logs?: string[];
        files?: string[];
        network?: {
            domains?: string[];
        };
    };
}

export interface FormData {
    name: string;
    path_name: string;
    target: string;
    ip: string;
    machine_name: string;
    description: string;
    notes: string;
    status: 'open' | 'investigating' | 'resolved' | 'closed';
    severity: 'low' | 'medium' | 'high' | 'critical';
    detectionType: 'c2_beacon' | 'data_exfiltration' | 'lateral_movement' | 'privilege_escalation' | 'persistence' | 'other';
    evidence_commands: string;
    evidence_logs: string;
    evidence_files: string;
    evidence_domains: string;
}

