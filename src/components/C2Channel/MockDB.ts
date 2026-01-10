import type { Detection } from './types';

export class MockDB {
    private key = 'c2_detections_v5';

    load(): Detection[] {
        const stored = localStorage.getItem(this.key);
        return stored ? JSON.parse(stored) : [];
    }

    save(data: Detection[]): void {
        localStorage.setItem(this.key, JSON.stringify(data));
    }

    generateId(): string {
        return 'evt-' + Math.random().toString(36).substr(2, 9);
    }

    create(data: Detection[], payload: Partial<Detection>, parentId: string | null = null): Detection {
        const id = this.generateId();
        let hierarchy = { level: 0, path: `/${id}`, isRoot: true, parent: null as string | null };

        if (parentId) {
            const parentDoc = this.findById(data, parentId);
            if (parentDoc) {
                hierarchy = {
                    level: parentDoc.level + 1,
                    path: `${parentDoc.path}/${id}`,
                    isRoot: false,
                    parent: parentId,
                };
            }
        }

        const newDoc: Detection = {
            ...payload,
            _id: id,
            ...hierarchy,
            name: payload.name || '',
            path_name: payload.path_name || '',
            target: payload.target || '',
            ip: payload.ip || '',
            machine_name: payload.machine_name || '',
            status: payload.status || 'open',
            severity: payload.severity || 'low',
            detectionType: payload.detectionType || 'other',
            timeline: payload.timeline || new Date().toISOString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        } as Detection;

        data.push(newDoc);
        this.save(data);
        return newDoc;
    }

    update(data: Detection[], id: string, payload: Partial<Detection>): Detection | null {
        const index = data.findIndex((d) => d._id === id);
        if (index === -1) return null;
        data[index] = { ...data[index], ...payload, updatedAt: new Date().toISOString() };
        this.save(data);
        return data[index];
    }

    delete(data: Detection[], id: string): void {
        const doc = this.findById(data, id);
        if (!doc) return;
        const filtered = data.filter((d) => !d.path.startsWith(doc.path));
        this.save(filtered);
    }

    findById(data: Detection[], id: string): Detection | undefined {
        return data.find((d) => d._id === id);
    }

    findRoots(data: Detection[]): Detection[] {
        return data.filter((d) => d.isRoot).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    findChildren(data: Detection[], parentId: string): Detection[] {
        return data.filter((d) => d.parent === parentId).sort((a, b) => a.level - b.level);
    }
}

