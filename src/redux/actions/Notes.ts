import axios from "axios";
import { NOTES_API_PATH } from "../services/AllApi";
import { getApiBaseUrl } from "../services/ApiPath";
import {
    NoteBasePayload,
    NoteCreatePayload,
    NoteUpdatePayload,
    FindingsQueryPayload,
    NotesQueryPayload
} from "../types/Notes";

export default class NotesAction {
    private notesCreateUri: string;
    private notesUpdateUri: string;
    private notesDeleteUri: string;
    private findingsGetAllUri: string;
    private findingsByTacticUri: string;
    private findingsByTechniqueUri: string;
    private findingsBySubTechniqueUri: string;

    constructor() {
        this.notesCreateUri = NOTES_API_PATH.NOTES.CREATE;
        this.notesUpdateUri = NOTES_API_PATH.NOTES.UPDATE;
        this.notesDeleteUri = NOTES_API_PATH.NOTES.DELETE;
        this.findingsGetAllUri = NOTES_API_PATH.NOTES.GET_ALL_FINDINGS;
        this.findingsByTacticUri = NOTES_API_PATH.NOTES.GET_FINDINGS_BY_TACTIC;
        this.findingsByTechniqueUri = NOTES_API_PATH.NOTES.GET_FINDINGS_BY_TECHNIQUE;
        this.findingsBySubTechniqueUri = NOTES_API_PATH.NOTES.GET_FINDINGS_BY_SUBTECHNIQUE;
    }

    private interpolateEndpoint(template: string, params: Record<string, string | number | undefined>) {
        return template.replace(/\{(\w+)\}/g, (_, key) => {
            const value = params[key];
            return value !== undefined && value !== null ? String(value) : "";
        });
    }

    private buildFormData(noteData: NoteBasePayload & { subprofileId?: string }) {
        const formData = new FormData();
        formData.append('title', noteData.title);
        formData.append('description', noteData.description);
        formData.append('profileId', noteData.profileId);
        formData.append('path_name', noteData.path_name);
        if (noteData.attackProfile) {
            formData.append('attackProfile', noteData.attackProfile);
        }
        if (noteData.status) {
            formData.append('status', noteData.status);
        }
        if (noteData.subprofileId) {
            formData.append('subprofileId', noteData.subprofileId);
        }

        if (noteData.file) {
            formData.append('file', noteData.file);
        }

        return formData;
    }

    // Create Note
    public async createNote(noteData: NoteCreatePayload) {
        const response = await axios.post(
            `${getApiBaseUrl()}${this.notesCreateUri}`,
            this.buildFormData(noteData),
            {
                headers: { 'Content-Type': 'multipart/form-data' }
            }
        );
        return response;
    }

    // Update Note
    public async updateNote(noteData: NoteUpdatePayload) {
        const endpoint = this.interpolateEndpoint(this.notesUpdateUri, { id: noteData.id });
        const response = await axios.put(
            `${getApiBaseUrl()}${endpoint}`,
            this.buildFormData(noteData),
            {
                headers: { 'Content-Type': 'multipart/form-data' }
            }
        );
        return response;
    }

    // Delete Note
    public async deleteNote(id: string) {
        const endpoint = this.interpolateEndpoint(this.notesDeleteUri, { id });
        const response = await axios.delete(`${getApiBaseUrl()}${endpoint}`);
        return response;
    }

    // Get All Notes
    public async getAllNotes(params: NotesQueryPayload) {
        // Resolve effective subprofileId:
        let effectiveSubprofileId: string | undefined = params.subprofileId;
        if (!effectiveSubprofileId && typeof window !== 'undefined') {
            const stored = localStorage.getItem('selectedSubProfile');
            if (stored && stored !== 'null') {
                effectiveSubprofileId = stored;
            }
        }
        if (!effectiveSubprofileId) {
            effectiveSubprofileId = 'undefined';
        }

        // Interpolate the base endpoint (remove query params from template first)
        const baseEndpoint = this.findingsGetAllUri.split('?')[0];
        const endpoint = this.interpolateEndpoint(baseEndpoint, {
            profileId: params.profileId,
            subprofileId: effectiveSubprofileId,
        });
        
        // Build query parameters - use path_name instead of path
        const queryParams = new URLSearchParams();
        queryParams.append('path', params.path_name);
        queryParams.append('page', String(params.page ?? 1));
        queryParams.append('limit', String(params.limit ?? 10));

        const url = `${getApiBaseUrl()}${endpoint}?${queryParams.toString()}`;
        const response = await axios.get(url);
        return response;
    }

    // Get All Findings
    public async getAllFindings(params: FindingsQueryPayload) {
        // Resolve effective subprofileId:
        // - If caller passes params.subprofileId, always use that.
        // - Otherwise, fall back to localStorage-selected subprofile (if any),
        //   and only then to literal 'undefined' for backward compatibility.
        let effectiveSubprofileId: string | undefined = params.subprofileId;
        if (!effectiveSubprofileId && typeof window !== 'undefined') {
            const stored = localStorage.getItem('selectedSubProfile');
            if (stored && stored !== 'null') {
                effectiveSubprofileId = stored;
            }
        }
        if (!effectiveSubprofileId) {
            effectiveSubprofileId = 'undefined';
        }

        // Interpolate the base endpoint (remove query params from template first)
        const baseEndpoint = this.findingsGetAllUri.split('?')[0];
        const endpoint = this.interpolateEndpoint(baseEndpoint, {
            profileId: params.profileId,
            subprofileId: effectiveSubprofileId,
        });
        
        // Build query parameters
        const queryParams = new URLSearchParams();
        queryParams.append('path', params.path ?? 'all');
        queryParams.append('page', String(params.page ?? 1));
        queryParams.append('limit', String(params.limit ?? 10));
        queryParams.append('attackProfile', params.attackProfile);

        const url = `${getApiBaseUrl()}${endpoint}?${queryParams.toString()}`;
        const response = await axios.get(url);
        return response;
    }

    // Get Findings By Tactic (path: reconnaissance)
    public async getFindingsByTactic(params: FindingsQueryPayload) {
        const baseEndpoint = this.findingsByTacticUri.split('?')[0];

        let effectiveSubprofileId: string | undefined = params.subprofileId;
        if (!effectiveSubprofileId && typeof window !== 'undefined') {
            const stored = localStorage.getItem('selectedSubProfile');
            if (stored && stored !== 'null') {
                effectiveSubprofileId = stored;
            }
        }
        if (!effectiveSubprofileId) {
            effectiveSubprofileId = 'undefined';
        }

        const endpoint = this.interpolateEndpoint(baseEndpoint, {
            profileId: params.profileId,
            subprofileId: effectiveSubprofileId,
        });
        
        const queryParams = new URLSearchParams();
        queryParams.append('path', params.path!); // e.g., "reconnaissance"
        queryParams.append('page', String(params.page ?? 1));
        queryParams.append('limit', String(params.limit ?? 10));
        queryParams.append('attackProfile', params.attackProfile);

        const url = `${getApiBaseUrl()}${endpoint}?${queryParams.toString()}`;
        const response = await axios.get(url);
        return response;
    }

    // Get Findings By Technique (path: reconnaissance/active_scanning)
    public async getFindingsByTechnique(params: FindingsQueryPayload) {
        const baseEndpoint = this.findingsByTechniqueUri.split('?')[0];

        let effectiveSubprofileId: string | undefined = params.subprofileId;
        if (!effectiveSubprofileId && typeof window !== 'undefined') {
            const stored = localStorage.getItem('selectedSubProfile');
            if (stored && stored !== 'null') {
                effectiveSubprofileId = stored;
            }
        }
        if (!effectiveSubprofileId) {
            effectiveSubprofileId = 'undefined';
        }

        const endpoint = this.interpolateEndpoint(baseEndpoint, {
            profileId: params.profileId,
            subprofileId: effectiveSubprofileId,
        });
        
        const queryParams = new URLSearchParams();
        queryParams.append('path', params.path!); // e.g., "reconnaissance/active_scanning"
        queryParams.append('page', String(params.page ?? 1));
        queryParams.append('limit', String(params.limit ?? 10));
        queryParams.append('attackProfile', params.attackProfile);

        const url = `${getApiBaseUrl()}${endpoint}?${queryParams.toString()}`;
        const response = await axios.get(url);
        return response;
    }

    // Get Findings By Sub Technique (path: reconnaissance/active_scanning/scanning_ip_blocks)
    public async getFindingsBySubTechnique(params: FindingsQueryPayload) {
        const baseEndpoint = this.findingsBySubTechniqueUri.split('?')[0];

        let effectiveSubprofileId: string | undefined = params.subprofileId;
        if (!effectiveSubprofileId && typeof window !== 'undefined') {
            const stored = localStorage.getItem('selectedSubProfile');
            if (stored && stored !== 'null') {
                effectiveSubprofileId = stored;
            }
        }
        if (!effectiveSubprofileId) {
            effectiveSubprofileId = 'undefined';
        }

        const endpoint = this.interpolateEndpoint(baseEndpoint, {
            profileId: params.profileId,
            subprofileId: effectiveSubprofileId,
        });
        
        const queryParams = new URLSearchParams();
        queryParams.append('path', params.path!); // e.g., "reconnaissance/active_scanning/scanning_ip_blocks"
        queryParams.append('page', String(params.page ?? 1));
        queryParams.append('limit', String(params.limit ?? 10));
        queryParams.append('attackProfile', params.attackProfile);

        const url = `${getApiBaseUrl()}${endpoint}?${queryParams.toString()}`;
        const response = await axios.get(url);
        return response;
    }
}

