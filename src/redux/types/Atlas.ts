import {
  MitreDataset,
  MitreTechnique,
  MitreTactic,
  MitreSubTechnique,
} from './Mitre';

// Atlas-specific aliases for MITRE types.
// This keeps atlas typing separate while reusing the same underlying shape.

export type AtlasSubTechnique = MitreSubTechnique;
export type AtlasTechnique = MitreTechnique;
export type AtlasTactic = MitreTactic;
export type AtlasDataset = MitreDataset;


