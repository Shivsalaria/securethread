import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  fetchFrameworks,
  initializeFrameworks,
  createFramework,
  deleteFramework,
  fetchNodes,
  createNode,
  fetchOrigins,
  fetchStatistics,
} from '../asyncthunk/c2Framework';
import {
  C2Framework,
  C2Node,
  C2Origin,
  C2Statistics,
} from '../types/C2Framework';

export interface C2FrameworkState {
  frameworks: C2Framework[];
  currentFramework: C2Framework | null;
  nodes: C2Node[];
  origins: C2Origin[];
  statistics: C2Statistics | null;
  loading: boolean;
  error: string | null;
  creatingNode: boolean;
  creatingFramework: boolean;
}

const initialState: C2FrameworkState = {
  frameworks: [],
  currentFramework: null,
  nodes: [],
  origins: [],
  statistics: null,
  loading: false,
  error: null,
  creatingNode: false,
  creatingFramework: false,
};

const c2FrameworkSlice = createSlice({
  name: 'c2Framework',
  initialState,
  reducers: {
    setCurrentFramework: (state, action: PayloadAction<C2Framework | null>) => {
      state.currentFramework = action.payload;
      state.nodes = [];
      state.origins = [];
      state.statistics = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearC2FrameworkState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Frameworks
      .addCase(fetchFrameworks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFrameworks.fulfilled, (state, action) => {
        state.loading = false;
        state.frameworks = action.payload;
      })
      .addCase(fetchFrameworks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Initialize Frameworks
      .addCase(initializeFrameworks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initializeFrameworks.fulfilled, (state, action) => {
        state.loading = false;
        state.frameworks = action.payload;
      })
      .addCase(initializeFrameworks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create Framework
      .addCase(createFramework.pending, (state) => {
        state.creatingFramework = true;
        state.error = null;
      })
      .addCase(createFramework.fulfilled, (state, action) => {
        state.creatingFramework = false;
        state.frameworks.push(action.payload);
      })
      .addCase(createFramework.rejected, (state, action) => {
        state.creatingFramework = false;
        state.error = action.payload as string;
      })
      // Fetch Nodes
      .addCase(fetchNodes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNodes.fulfilled, (state, action) => {
        state.loading = false;
        state.nodes = action.payload;
      })
      .addCase(fetchNodes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create Node
      .addCase(createNode.pending, (state) => {
        state.creatingNode = true;
        state.error = null;
      })
      .addCase(createNode.fulfilled, (state, action) => {
        state.creatingNode = false;
        state.nodes.push(action.payload);
      })
      .addCase(createNode.rejected, (state, action) => {
        state.creatingNode = false;
        state.error = action.payload as string;
      })
      // Fetch Origins
      .addCase(fetchOrigins.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrigins.fulfilled, (state, action) => {
        state.loading = false;
        state.origins = action.payload;
      })
      .addCase(fetchOrigins.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch Statistics
      .addCase(fetchStatistics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatistics.fulfilled, (state, action) => {
        state.loading = false;
        state.statistics = action.payload;
      })
      .addCase(fetchStatistics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete Framework
      .addCase(deleteFramework.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFramework.fulfilled, (state, action) => {
        state.loading = false;
        state.frameworks = state.frameworks.filter(
          (fw) => fw._id !== action.payload
        );
        // If deleted framework was current, clear it
        if (state.currentFramework?._id === action.payload) {
          state.currentFramework = null;
          state.nodes = [];
          state.origins = [];
          state.statistics = null;
        }
      })
      .addCase(deleteFramework.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setCurrentFramework, clearError, clearC2FrameworkState } =
  c2FrameworkSlice.actions;

export default c2FrameworkSlice.reducer;

