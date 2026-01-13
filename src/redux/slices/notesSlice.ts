import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  createNote,
  updateNote,
  getAllNotes,
  deleteNote,
  getAllFindings,
  getFindingsByTactic,
  getFindingsByTechnique,
  getFindingsBySubTechnique,
} from '../asyncthunk/notes';

interface Note {
  id: string;
  _id: string;
  title: string;
  description: string;
  profileId?: string;
  path_name?: string;
  attackProfile?: string;
  status?: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotesState {
  notes: Note[];
  findings: Note[];
  currentNote: Note | null;
  loading: boolean;
  error: string | null;
}

const initialState: NotesState = {
  notes: [],
  findings: [],
  currentNote: null,
  loading: false,
  error: null,
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    clearCurrentNote: (state) => {
      state.currentNote = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearNotes: (state) => {
      state.notes = [];
      state.currentNote = null;
      state.error = null;
    },
    clearFindings: (state) => {
      state.findings = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Create Note
    builder
      .addCase(createNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createNote.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update Note
      .addCase(updateNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateNote.fulfilled, (state) => {
        state.loading = false;
        state.currentNote = null;
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Get All Notes
      .addCase(getAllNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllNotes.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.loading = false;
        state.notes = action.payload;
      })
      .addCase(getAllNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Delete Note
      .addCase(deleteNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteNote.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.notes = state.notes.filter((note) => note.id !== action.payload);
        if (state.currentNote?.id === action.payload) {
          state.currentNote = null;
        }
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Get All Findings
      .addCase(getAllFindings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllFindings.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.loading = false;
        state.findings = action.payload || [];
      })
      .addCase(getAllFindings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Get Findings By Tactic
      .addCase(getFindingsByTactic.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFindingsByTactic.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.loading = false;
        state.findings = action.payload || [];
      })
      .addCase(getFindingsByTactic.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Get Findings By Technique
      .addCase(getFindingsByTechnique.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFindingsByTechnique.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.loading = false;
        state.findings = action.payload || [];
      })
      .addCase(getFindingsByTechnique.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Get Findings By Sub Technique
      .addCase(getFindingsBySubTechnique.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFindingsBySubTechnique.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.loading = false;
        state.findings = action.payload || [];
      })
      .addCase(getFindingsBySubTechnique.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentNote, clearError, clearNotes, clearFindings } = notesSlice.actions;
export default notesSlice.reducer;

