import { createAsyncThunk } from '@reduxjs/toolkit';
import NotesAction from '@/redux/actions/Notes';
import { AppDispatch } from '@/redux/store/store';
import {
    DeleteNotePayload,
    NoteCreatePayload,
    NoteUpdatePayload,
    NotesQueryPayload
} from '@/redux/types/Notes';

const notesAction = new NotesAction();

const defaultPagination = {
    page: 1,
    limit: 10,
};

const buildQueryPayload = (payload: NotesQueryPayload) => ({
    profileId: payload.profileId,
    path_name: payload.path_name,
    subprofileId: payload.subprofileId,
    page: payload.page ?? defaultPagination.page,
    limit: payload.limit ?? defaultPagination.limit,
});

const refreshNotes = (
    dispatch: AppDispatch,
    payload: Pick<NotesQueryPayload, 'profileId' | 'path_name'> & { subprofileId?: string }
) =>
    dispatch(getAllNotes(buildQueryPayload({
        profileId: payload.profileId,
        path_name: payload.path_name,
        subprofileId: payload.subprofileId,
    })));

// Create Note
export const createNote = createAsyncThunk(
    'notes/createNote',
    async (noteData: NoteCreatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
        try {
            const response = await notesAction.createNote(noteData);
            const shouldRefresh = response.status === 201 && response.data?.success;
            if (shouldRefresh) {
                await refreshNotes(dispatch as AppDispatch, {
                    profileId: noteData.profileId,
                    path_name: noteData.path_name,
                    subprofileId: noteData.subprofileId,
                });
            }
            return fulfillWithValue(response.data);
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
            const shouldRefresh = response.status === 201 && response.data?.success;
            if (shouldRefresh) {
                await refreshNotes(dispatch as AppDispatch, {
                    profileId: noteData.profileId,
                    path_name: noteData.path_name,
                    subprofileId: noteData.subprofileId,
                });
            }
            return fulfillWithValue(response.data);
        } catch (error: any) {
            return rejectWithValue(error.response?.data || '');
        }
    }
);

// Delete Note
export const deleteNote = createAsyncThunk(
    'notes/deleteNote',
    async (payload: DeleteNotePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
        try {
            const response = await notesAction.deleteNote(payload.id);
            if (response.status && response.status === 200) {
                await refreshNotes(dispatch as AppDispatch, {
                    profileId: payload.profileId,
                    path_name: payload.path_name,
                    subprofileId: payload.subprofileId,
                });
                return fulfillWithValue(payload.id);
            }
            return rejectWithValue('');
        } catch (error: any) {
            return rejectWithValue(error.response?.data || '');
        }
    }
);

// Get All Notes
export const getAllNotes = createAsyncThunk(
    'notes/getAllNotes',
    async (params: NotesQueryPayload, { rejectWithValue, fulfillWithValue }) => {
        try {
            const response = await notesAction.getAllNotes(buildQueryPayload(params));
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
