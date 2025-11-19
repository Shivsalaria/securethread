import axios from "axios";
import { NOTES_API_PATH } from "../services/AllApi";
import { API_BASE_URL } from "../services/ApiPath";
import {
    NoteBasePayload,
    NoteCreatePayload,
    NoteUpdatePayload,
    NotesQueryPayload
} from "../types/Notes";

export default class NotesAction {
    private notesCreateUri: string;
    private notesUpdateUri: string;
    private notesDeleteUri: string;
    private notesGetAllUri: string;

    constructor() {
        this.notesCreateUri = NOTES_API_PATH.NOTES.CREATE;
        this.notesUpdateUri = NOTES_API_PATH.NOTES.UPDATE;
        this.notesDeleteUri = NOTES_API_PATH.NOTES.DELETE;
        this.notesGetAllUri = NOTES_API_PATH.NOTES.GET_ALL_NOTES;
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
            `${API_BASE_URL}${this.notesCreateUri}`,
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
            `${API_BASE_URL}${endpoint}`,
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
        const response = await axios.delete(`${API_BASE_URL}${endpoint}`);
        return response;
    }

    // Get All Notes
    public async getAllNotes(params: NotesQueryPayload) {
        const endpoint = this.interpolateEndpoint(this.notesGetAllUri, {
            profileId: params.profileId,
            subprofileId: params.subprofileId ?? 'undefined',
            path_name: params.path_name,
            page: params.page ?? 1,
            limit: params.limit ?? 10,
        });
        const response = await axios.get(`${API_BASE_URL}${endpoint}`);
        return response;
    }
}

