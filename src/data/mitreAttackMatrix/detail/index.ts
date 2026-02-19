import { MitreAttackDetail } from '@/types/mitreAttackDetail';

import reconnaissanceData from './reconnaissance.json';
import resourceDevelopmentData from './resource-development.json';
import initialAccessData from './initial-access.json';
import executionData from './execution.json';
import persistenceData from './persistence.json';
import privilegeEscalationData from './privilege-escalation.json';
import defenseEvasionData from './defense-evasion.json';
import credentialAccessData from './credential-access.json';
import discoveryData from './discovery.json';
import lateralMovementData from './lateral-movement.json';
import collectionData from './collection.json';
import commandAndControlData from './command-and-control.json';
import exfiltrationData from './exfiltration.json';
import impactData from './impact.json';

export const mitreAttackDetailData: Record<string, MitreAttackDetail> = {
  'reconnaissance': reconnaissanceData as MitreAttackDetail,
  'resource-development': resourceDevelopmentData as MitreAttackDetail,
  'initial-access': initialAccessData as MitreAttackDetail,
  'execution': executionData as MitreAttackDetail,
  'persistence': persistenceData as MitreAttackDetail,
  'privilege-escalation': privilegeEscalationData as MitreAttackDetail,
  'defense-evasion': defenseEvasionData as MitreAttackDetail,
  'credential-access': credentialAccessData as MitreAttackDetail,
  'discovery': discoveryData as MitreAttackDetail,
  'lateral-movement': lateralMovementData as MitreAttackDetail,
  'collection': collectionData as MitreAttackDetail,
  'command-and-control': commandAndControlData as MitreAttackDetail,
  'exfiltration': exfiltrationData as MitreAttackDetail,
  'impact': impactData as MitreAttackDetail,
};

export function getMitreAttackDetail(tactic: string): MitreAttackDetail | null {
  return mitreAttackDetailData[tactic.toLowerCase()] || null;
}
