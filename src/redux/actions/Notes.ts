import { NOTES_API_PATH } from "../services/apiPath";
import axios from "axios";
import { API_BASE_URL } from "../services/apiPath";
import { NoteCreatePayload, NoteUpdatePayload, SubProfileNoteCreatePayload } from "../types/Notes";

export default class NotesAction {
    private notesCreateApiuri: string;
    private notesUpdateApiuri: string;
    private notesDeleteApiuri: string;
    private notesGetAllApiuri: string;
    private notesGetAllSubProfileNotesApiuri: string;
    private notesCreateSubProfileNoteApiuri: string;

    constructor() {
        this.notesCreateApiuri = NOTES_API_PATH.NOTES.CREATE;
        this.notesUpdateApiuri = NOTES_API_PATH.NOTES.UPDATE;
        this.notesDeleteApiuri = NOTES_API_PATH.NOTES.DELETE;
        this.notesGetAllApiuri = NOTES_API_PATH.NOTES.ALL;
        this.notesGetAllSubProfileNotesApiuri = NOTES_API_PATH.NOTES.GET_SUB_PROFILE_NOTES;
        this.notesCreateSubProfileNoteApiuri = NOTES_API_PATH.NOTES.CREATE_SUB_PROFILE_NOTES;
    }

    // Create Note
    public async createNote(noteData: NoteCreatePayload) {   
        try {
            const response = await axios.post(`${API_BASE_URL}${this.notesCreateApiuri}`, noteData);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    // Update Note
    public async updateNote(noteData: NoteUpdatePayload) {
        try {
            const response = await axios.put(`${API_BASE_URL}${this.notesUpdateApiuri}/${noteData.id}`, noteData);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    // Delete Note
    public async deleteNote(id: string) {
        try {
            const response = await axios.delete(`${API_BASE_URL}${this.notesDeleteApiuri}/${id}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    // Get All Profile Notes
    public async getAllProfileNotes(profileId: string) {
        try {
            const response = await axios.get(`${API_BASE_URL}${this.notesGetAllApiuri}/${profileId}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    // Get All Sub Profile Notes
    public async getAllSubProfileNotes(subprofileId: string) {
        try {
            const response = await axios.get(`${API_BASE_URL}${this.notesGetAllSubProfileNotesApiuri}/${subprofileId}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    // Create Sub Profile Note
    public async createSubProfileNote(noteData: SubProfileNoteCreatePayload) {
        try {
            const response = await axios.post(`${API_BASE_URL}${this.notesCreateSubProfileNoteApiuri}`, noteData);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }
}

