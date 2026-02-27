import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchAtlasMatrix, persistAtlasMatrix } from '../asyncthunk/atlas';
import { MitreDataset } from '../types/Mitre';
import {
  deepClone,
  normalizeMitreDataset,
  updateTacticProgress,
  updateTechniqueProgress,
} from '../utils/mitre';

interface ToggleTechniquePayload {
  tacticIndex: number;
  techniqueIndex: number;
}

interface ToggleSubTechniquePayload extends ToggleTechniquePayload {
  subIndex: number;
}

interface ToggleTechniqueScopePayload {
  tacticIndex: number;
  techniqueIndex: number;
}

interface ToggleSubTechniqueScopePayload extends ToggleTechniqueScopePayload {
  subIndex: number;
}

interface UpdateTechniqueNotePayload {
  tacticIndex: number;
  techniqueIndex: number;
  note: string;
}

interface UpdateSubTechniqueNotePayload extends UpdateTechniqueNotePayload {
  subIndex: number;
}

export interface AtlasState {
  dataset: MitreDataset | null;
  originalDataset: MitreDataset | null;
  loading: boolean;
  saving: boolean;
  hasUnsavedChanges: boolean;
  error: string | null;
}

const initialState: AtlasState = {
  dataset: null,
  originalDataset: null,
  loading: false,
  saving: false,
  hasUnsavedChanges: false,
  error: null,
};

const atlasSlice = createSlice({
  name: 'atlas',
  initialState,
  reducers: {
    clearAtlasState: () => initialState,
    resetAtlasData(state) {
      state.dataset = null;
      state.originalDataset = null;
      state.hasUnsavedChanges = false;
      state.error = null;
    },
    restoreAtlasFromOriginal(state) {
      if (!state.originalDataset) {
        return;
      }
      state.dataset = deepClone(state.originalDataset);
      state.hasUnsavedChanges = false;
      state.error = null;
    },
    setAtlasDataset(state, action: PayloadAction<MitreDataset>) {
      state.dataset = normalizeMitreDataset(action.payload);
      state.originalDataset = deepClone(state.dataset);
      state.hasUnsavedChanges = false;
    },
    toggleAtlasTechnique(state, action: PayloadAction<ToggleTechniquePayload>) {
      if (!state.dataset) {
        return;
      }

      const dataset = deepClone(state.dataset);
      const { tacticIndex, techniqueIndex } = action.payload;
      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;

      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique) return;

      const newState = !technique.state;
      technique.state = newState;
      technique.sub_techniques = (technique.sub_techniques ?? []).map((sub) => ({
        ...sub,
        state: newState ? true : sub.state,
      }));

      tactic.sub_tactics[techniqueIndex] = updateTechniqueProgress(technique);
      dataset.techniques[tacticIndex] = updateTacticProgress(tactic);

      state.dataset = dataset;
      state.hasUnsavedChanges = true;
    },
    toggleAtlasSubTechnique(
      state,
      action: PayloadAction<ToggleSubTechniquePayload>,
    ) {
      if (!state.dataset) {
        return;
      }

      const dataset = deepClone(state.dataset);
      const { tacticIndex, techniqueIndex, subIndex } = action.payload;
      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;

      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique || !technique.sub_techniques?.length) return;

      technique.sub_techniques = technique.sub_techniques.map((sub, index) =>
        index === subIndex ? { ...sub, state: !sub.state } : sub,
      );

      const allCompleted = technique.sub_techniques.every((sub) => sub.state);
      technique.state = allCompleted ? true : technique.state;

      tactic.sub_tactics[techniqueIndex] = updateTechniqueProgress(technique);
      dataset.techniques[tacticIndex] = updateTacticProgress(tactic);

      state.dataset = dataset;
      state.hasUnsavedChanges = true;
    },
    toggleAtlasTechniqueScope(state, action: PayloadAction<ToggleTechniqueScopePayload>) {
      if (!state.dataset) {
        return;
      }

      const dataset = deepClone(state.dataset);
      const { tacticIndex, techniqueIndex } = action.payload;
      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;

      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique) return;

      const newInScope = !(technique.inScope ?? false);
      technique.inScope = newInScope;
      technique.sub_techniques = (technique.sub_techniques ?? []).map((sub) => ({
        ...sub,
        inScope: newInScope ? true : (sub.inScope ?? false),
      }));

      tactic.sub_tactics[techniqueIndex] = updateTechniqueProgress(technique);
      dataset.techniques[tacticIndex] = updateTacticProgress(tactic);

      state.dataset = dataset;
      state.hasUnsavedChanges = true;
    },
    toggleAtlasSubTechniqueScope(
      state,
      action: PayloadAction<ToggleSubTechniqueScopePayload>,
    ) {
      if (!state.dataset) {
        return;
      }

      const dataset = deepClone(state.dataset);
      const { tacticIndex, techniqueIndex, subIndex } = action.payload;
      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;

      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique || !technique.sub_techniques?.length) return;

      technique.sub_techniques = technique.sub_techniques.map((sub, index) =>
        index === subIndex ? { ...sub, inScope: !(sub.inScope ?? false) } : sub,
      );

      const allInScope = technique.sub_techniques.every((sub) => sub.inScope ?? false);
      technique.inScope = allInScope ? true : (technique.inScope ?? false);

      tactic.sub_tactics[techniqueIndex] = updateTechniqueProgress(technique);
      dataset.techniques[tacticIndex] = updateTacticProgress(tactic);

      state.dataset = dataset;
      state.hasUnsavedChanges = true;
    },
    updateAtlasTechniqueNote(state, action: PayloadAction<UpdateTechniqueNotePayload>) {
      if (!state.dataset) return;
      const dataset = deepClone(state.dataset);
      const { tacticIndex, techniqueIndex, note } = action.payload;
      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;
      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique) return;
      technique.note = note;
      tactic.sub_tactics[techniqueIndex] = updateTechniqueProgress(technique);
      dataset.techniques[tacticIndex] = updateTacticProgress(tactic);
      state.dataset = dataset;
      state.hasUnsavedChanges = true;
    },
    updateAtlasSubTechniqueNote(state, action: PayloadAction<UpdateSubTechniqueNotePayload>) {
      if (!state.dataset) return;
      const dataset = deepClone(state.dataset);
      const { tacticIndex, techniqueIndex, subIndex, note } = action.payload;
      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;
      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique || !technique.sub_techniques?.length) return;
      const sub = technique.sub_techniques[subIndex];
      if (!sub) return;
      sub.note = note;
      technique.sub_techniques[subIndex] = sub;
      tactic.sub_tactics[techniqueIndex] = updateTechniqueProgress(technique);
      dataset.techniques[tacticIndex] = updateTacticProgress(tactic);
      state.dataset = dataset;
      state.hasUnsavedChanges = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAtlasMatrix.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAtlasMatrix.fulfilled, (state, action) => {
        state.loading = false;
        state.dataset = action.payload;
        state.originalDataset = deepClone(action.payload);
        state.hasUnsavedChanges = false;
      })
      .addCase(fetchAtlasMatrix.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.dataset = null;
      })
      .addCase(persistAtlasMatrix.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(persistAtlasMatrix.fulfilled, (state) => {
        state.saving = false;
        if (state.dataset) {
          state.originalDataset = deepClone(state.dataset);
        }
        state.hasUnsavedChanges = false;
      })
      .addCase(persistAtlasMatrix.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  clearAtlasState,
  resetAtlasData,
  restoreAtlasFromOriginal,
  setAtlasDataset,
  toggleAtlasTechnique,
  toggleAtlasSubTechnique,
  toggleAtlasTechniqueScope,
  toggleAtlasSubTechniqueScope,
  updateAtlasTechniqueNote,
  updateAtlasSubTechniqueNote,
} = atlasSlice.actions;

export default atlasSlice.reducer;

