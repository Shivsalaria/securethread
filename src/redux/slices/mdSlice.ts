import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createMd, getMd, updateMd } from '../asyncthunk/md';
import { MdDocument } from '../types/Md';

const extractDocument = (payload: any): MdDocument | null => {
    if (!payload) return null;
    if (payload.data) {
        if (Array.isArray(payload.data)) {
            return payload.data[0] ?? null;
        }
        return payload.data;
    }
    return payload;
};

export interface MdState {
    document: MdDocument | null;
    loading: boolean;
    saving: boolean;
    error: string | null;
}

const initialState: MdState = {
    document: null,
    loading: false,
    saving: false,
    error: null
};

const mdSlice = createSlice({
    name: 'md',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Create MD
            .addCase(createMd.pending, (state) => {
                state.saving = true;
                state.error = null;
            })
            .addCase(createMd.fulfilled, (state) => {
                state.saving = false;
            })
            .addCase(createMd.rejected, (state, action) => {
                state.saving = false;
                state.error = action.payload as string;
            })

            // Get MD
            .addCase(getMd.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getMd.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.document = extractDocument(action.payload);
            })
            .addCase(getMd.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                state.document = null;
            })

            // Update MD
            .addCase(updateMd.pending, (state) => {
                state.saving = true;
                state.error = null;
            })
            .addCase(updateMd.fulfilled, (state) => {
                state.saving = false;
            })
            .addCase(updateMd.rejected, (state, action) => {
                state.saving = false;
                state.error = action.payload as string;
            });
    }
});

export default mdSlice.reducer;
