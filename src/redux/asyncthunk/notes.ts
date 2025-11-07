import { createAsyncThunk } from '@reduxjs/toolkit';
import NotesAction from '@/redux/actions/Notes';
import { NoteCreatePayload, NoteUpdatePayload, SubProfileNoteCreatePayload } from '@/redux/types/Notes';

const notesAction = new NotesAction();

// Create Note
export const createNote = createAsyncThunk(
    'notes/createNote',
    async (noteData: NoteCreatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
        try {
            const response = await notesAction.createNote(noteData);
            if (response.status && response.status === 200) {
                if (noteData.profileId) {
                    await dispatch(getAllProfileNotes(noteData.profileId));
                }
                return fulfillWithValue(response.data);
            }
            return rejectWithValue('');
        } catch (error: any) {
            console.error('Error creating note:', error);
            return rejectWithValue(error.response?.data || '');
        }
    }
);

// Update Note
export const updateNote = createAsyncThunk(
    'notes/updateNote',
    async (noteData: NoteUpdatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
        try {
            const response = await notesAction.updateNote(noteData);
            if (response.status && response.status === 200) {
                await dispatch(getAllProfileNotes(noteData.profileId));
                return fulfillWithValue(response.data);
            }
            return rejectWithValue('');
        } catch (error: any) {
            return rejectWithValue(error.response?.data || '');
        }
    }
);

// Delete Note
export const deleteNote = createAsyncThunk(
    'notes/deleteNote',
    async ({ id, profileId }: { id: string; profileId: string }, { rejectWithValue, fulfillWithValue, dispatch }) => {
        try {
            const response = await notesAction.deleteNote(id);
            if (response.status && response.status === 200) {
                await dispatch(getAllProfileNotes(profileId));
                return fulfillWithValue(id);
            }
            return rejectWithValue('');
        } catch (error: any) {
            return rejectWithValue(error.response?.data || '');
        }
    }
);

// Get All Profile Notes
export const getAllProfileNotes = createAsyncThunk(
    'notes/getAllProfileNotes',
    async (profileId: string, { rejectWithValue, fulfillWithValue }) => {
        try {
            const response = await notesAction.getAllProfileNotes(profileId);
            if (response.status && response.status === 200) {
                return fulfillWithValue(response.data.data);
            }
            return rejectWithValue('');
        } catch (error: any) {
            console.error('Error fetching notes:', error);
            return rejectWithValue(error.response?.data || '');
        }
    }
);

// Get All Sub Profile Notes
export const getAllSubProfileNotes = createAsyncThunk(
    'notes/getAllSubProfileNotes',
    async (subprofileId: string, { rejectWithValue, fulfillWithValue }) => {
        try {
            const response = await notesAction.getAllSubProfileNotes(subprofileId);
            if (response.status && response.status === 200) {
                return fulfillWithValue(response.data.data);
            }
            return rejectWithValue('');
        } catch (error: any) {
            console.error('Error fetching notes:', error);
            return rejectWithValue(error.response?.data || '');
        }
    }
);

// Create Sub Profile Note
export const createSubProfileNote = createAsyncThunk(
    'notes/createSubProfileNote',
    async (noteData: SubProfileNoteCreatePayload, { rejectWithValue, fulfillWithValue }) => {
        try {
            const response = await notesAction.createSubProfileNote(noteData);
            if (response.status && response.status === 200) {
                return fulfillWithValue(response.data);
            }
            return rejectWithValue('');
        } catch (error: any) {
            return rejectWithValue(error.response?.data || '');
        }
    }
);

