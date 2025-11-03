import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createMd, getMd, updateMd } from '../../actions/mdActions';

export interface MdState {
    data: any;
    loading: boolean;
    error: string | null;
}

const initialState: MdState = {
    data: null,
    loading: false,
    error: null
};

const mdSlice = createSlice({
    name: 'md',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Create MD
        builder
            .addCase(createMd.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createMd.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(createMd.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

        // Get MD
            .addCase(getMd.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getMd.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(getMd.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

        // Update MD
            .addCase(updateMd.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateMd.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(updateMd.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
});

export default mdSlice.reducer; 