import mitreNavData from './mitreAttackMatrix/mitre-nav';

export const attackMatrixData = {
  techniques: mitreNavData,
} as const;

export type AttackMatrix = typeof attackMatrixData;

export default attackMatrixData;
